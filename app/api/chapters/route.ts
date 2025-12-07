import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import grayMatter from "gray-matter";

interface Chapter {
  slug: string;
  title: string;
  description: string;
  content: string;
  part: string;
  chapter_number: number;
}

export async function GET() {
  const contentDir = path.join(process.cwd(), "content", "chapters");
  const chapters: Chapter[] = [];

  function collectChapters(dir: string, basePath: string = "") {
    const items = fs.readdirSync(dir);

    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        collectChapters(fullPath, basePath ? `${basePath}/${item}` : item);
      } else if (item.endsWith(".mdx")) {
        const slug = basePath ? `${basePath}/${item.replace(".mdx", "")}` : item.replace(".mdx", "");
        try {
          const fileContents = fs.readFileSync(fullPath, "utf-8");
          const { data, content } = grayMatter(fileContents);

          chapters.push({
            slug,
            title: data.title || item,
            description: data.description || "",
            content: content.replace(/\n/g, " ").substring(0, 1000), // Truncate for search
            part: data.part || basePath.split('-')[0] || "General",
            chapter_number: data.chapter_number || parseInt(slug.split('-')[0]) || 0,
          });
        } catch (e) {
          // Skip invalid files
        }
      }
    }
  }

  if (fs.existsSync(contentDir)) {
    collectChapters(contentDir);
  }

  chapters.sort((a, b) => a.chapter_number - b.chapter_number);

  return NextResponse.json(chapters);
}