import { NextRequest, NextResponse } from "next/server";

interface SearchResult {
  slug: string;
  title: string;
  description: string;
  content: string;
  snippet: string;
  part: string;
  chapterNumber: number;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase() || "";

  if (!query) {
    return NextResponse.json([]);
  }

  // Get all chapters
  const chaptersResponse = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/chapters`);
  const chapters = await chaptersResponse.json();

  // Search through chapters
  const results: SearchResult[] = [];

  for (const chapter of chapters) {
    const searchableText = [
      chapter.title,
      chapter.description,
      chapter.content
    ].join(" ").toLowerCase();

    const queryWords = query.split(" ").filter(word => word.length > 2);
    let matchScore = 0;
    let snippet = "";

    // Check for matches
    for (const word of queryWords) {
      if (chapter.title.toLowerCase().includes(word)) {
        matchScore += 10; // Title matches are weighted higher
      }
      if (chapter.description.toLowerCase().includes(word)) {
        matchScore += 5;
      }
      const contentMatches = (chapter.content.toLowerCase().match(new RegExp(word, "g")) || []).length;
      matchScore += contentMatches;

      // Get snippet for first content match
      if (!snippet && contentMatches > 0) {
        const index = chapter.content.toLowerCase().indexOf(word);
        const start = Math.max(0, index - 100);
        const end = Math.min(chapter.content.length, index + 200);
        snippet = chapter.content.substring(start, end);
      }
    }

    if (matchScore > 0) {
      results.push({
        slug: chapter.slug,
        title: chapter.title,
        description: chapter.description,
        content: chapter.content,
        snippet: snippet,
        part: chapter.part,
        chapterNumber: chapter.chapter_number,
      });
    }
  }

  // Sort by relevance score
  results.sort((a, b) => {
    const scoreA = query.split(" ").reduce((score, word) => {
      if (a.title.toLowerCase().includes(word)) score += 10;
      if (a.description.toLowerCase().includes(word)) score += 5;
      return score;
    }, 0);

    const scoreB = query.split(" ").reduce((score, word) => {
      if (b.title.toLowerCase().includes(word)) score += 10;
      if (b.description.toLowerCase().includes(word)) score += 5;
      return score;
    }, 0);

    return scoreB - scoreA;
  });

  return NextResponse.json(results);
}