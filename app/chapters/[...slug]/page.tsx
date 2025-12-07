import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import React from "react";
import { ChevronLeft, ChevronRight, BookOpen, Cpu, CircuitBoard, AlertTriangle, Lightbulb, Info } from "lucide-react";
import { ChapterHeader } from "@/components/BookTheme";
import { MDXProvider } from "@/components/MDXProvider";
import grayMatter from "gray-matter";

// Custom MDX components
const CustomCallout = ({ type, children }: { type: string; children: React.ReactNode }) => {
  const getIcon = () => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-red-400" />;
      case 'tip':
        return <Lightbulb className="w-5 h-5 text-cyan-400" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-blue-400" />;
    }
  };

  const getColorClasses = () => {
    switch (type) {
      case 'warning':
        return 'border-red-500 bg-red-500/10 text-red-300';
      case 'tip':
        return 'border-cyan-500 bg-cyan-500/10 text-cyan-300';
      case 'info':
      default:
        return 'border-blue-500 bg-blue-500/10 text-blue-300';
    }
  };

  return (
    <div className={`border-l-4 ${getColorClasses()} pl-4 py-3 mb-6 rounded-r-lg`}>
      <div className="flex items-start gap-3">
        {getIcon()}
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
};

const CustomDiagram = ({ title, children }: { title?: string; children: React.ReactNode }) => {
  return (
    <div className="mb-8">
      {title && (
        <h4 className="text-lg font-semibold text-cyan-400 mb-3">{title}</h4>
      )}
      <div className="bg-gray-900/80 border border-cyan-500/30 rounded-lg p-4 overflow-x-auto">
        <pre className="text-cyan-300 font-mono text-sm leading-relaxed whitespace-pre-wrap">
          {children}
        </pre>
      </div>
    </div>
  );
};

const CustomEquation = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="my-6 flex justify-center">
      <div className="bg-gray-800/50 border border-magenta-500/30 rounded-lg px-6 py-3">
        <span className="text-magenta-300 font-mono text-lg">{children}</span>
      </div>
    </div>
  );
};

const CustomExample = ({ title, children }: { title?: string; children: React.ReactNode }) => {
  return (
    <div className="mb-6 border border-cyan-500/30 rounded-lg">
      {title && (
        <div className="bg-cyan-500/20 border-b border-cyan-500/30 px-4 py-2">
          <span className="text-cyan-400 font-semibold">{title}</span>
        </div>
      )}
      <div className="p-4 text-gray-300">{children}</div>
    </div>
  );
};

// Simple MDX Content Renderer
const MDXContentRenderer = ({ content }: { content: string }) => {
  // First, completely strip ** from the entire content
  const cleanContent = content.replace(/\*\*/g, '');

  // Then process the clean content normally
  const processMarkdown = (text: string) => {
    // Remove H1 titles (already shown in header)
    let processed = text.replace(/^# .+$/gm, '');

    // Split by newlines to preserve structure
    const lines = processed.split('\n');
    const elements: React.ReactNode[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (!line) {
        // Add spacing for empty lines
        if (elements.length > 0 && elements[elements.length - 1] !== <br key={`br-${i}`} />) {
          elements.push(<br key={`br-${i}`} />);
        }
        continue;
      }

      // Headers
      if (line.startsWith('## ')) {
        const title = line.substring(3).trim();
        elements.push(
          <h2 key={i} className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mt-6 sm:mt-8 mb-3 sm:mb-5 bg-gradient-to-r from-cyan-400 via-purple-500 to-magenta-400 bg-clip-text text-transparent leading-tight px-1">
            {title}
          </h2>
        );
        continue;
      }

      if (line.startsWith('### ')) {
        const title = line.substring(4).trim();
        elements.push(
          <h3 key={i} className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mt-4 sm:mt-6 mb-2 sm:mb-4 text-cyan-300 leading-tight px-1">
            {title}
          </h3>
        );
        continue;
      }

      if (line.startsWith('#### ')) {
        const title = line.substring(5).trim();
        elements.push(
          <h4 key={i} className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold mt-3 sm:mt-4 mb-2 sm:mb-3 text-magenta-300 leading-tight px-1">
            {title}
          </h4>
        );
        continue;
      }

      // Lists
      if (line.startsWith('- ')) {
        const listItems = [];
        let j = i;

        // Collect all consecutive list items
        while (j < lines.length && lines[j].trim().startsWith('- ')) {
          const content = lines[j].trim().substring(2);
          listItems.push(
            <li key={j} className="ml-2 sm:ml-4 md:ml-6 mb-2 sm:mb-3 text-sm sm:text-base text-gray-300 flex items-start leading-relaxed">
              <span className="text-magenta-400 mr-2 sm:mr-3 mt-0.5 text-sm sm:text-base flex-shrink-0">•</span>
              <span className="flex-1 break-words overflow-wrap-anywhere">{processInlineElements(content)}</span>
            </li>
          );
          j++;
        }

        elements.push(
          <ul key={i} className="list-none mb-3 sm:mb-4">
            {listItems}
          </ul>
        );

        i = j - 1; // Skip processed items
        continue;
      }

      // Code blocks
      if (line.startsWith('```')) {
        const language = line.substring(3).trim();
        const codeLines = [];
        i++;

        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }

        const code = codeLines.join('\n');
        elements.push(
          <div key={i} className="relative mb-4 sm:mb-6 w-full">
            <div className="flex items-center justify-between bg-gray-900/80 border border-cyan-500/30 rounded-t-lg px-2 sm:px-3 md:px-4 py-2">
              <span className="text-cyan-400 text-xs sm:text-sm font-mono truncate">{language || 'text'}</span>
              <div className="flex gap-2 flex-shrink-0">
                <span className="w-2 h-2 bg-red-400 rounded-full"></span>
                <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              </div>
            </div>
            <pre className="bg-gray-900/90 border border-cyan-500/30 border-t-0 rounded-b-lg p-2 sm:p-3 md:p-4 overflow-x-auto text-xs sm:text-sm">
              <code className="text-cyan-300 font-mono leading-relaxed">{code}</code>
            </pre>
          </div>
        );
        continue;
      }

      // Regular paragraphs
      elements.push(
        <p key={i} className="text-sm sm:text-base leading-relaxed sm:leading-relaxed mb-3 sm:mb-4 text-gray-300 px-1 break-words">
          {processInlineElements(line)}
        </p>
      );
    }

    return elements;
  };

  const processInlineElements = (text: string) => {
    // Process inline code `code`
    let processed = text.replace(/`([^`]+)`/g, '<code class="px-1 sm:px-2 py-0.5 sm:py-1 bg-cyan-500/20 border border-cyan-500/50 rounded text-cyan-300 font-mono text-xs sm:text-sm break-all">$1</code>');

    // Process links [text](url)
    processed = processed.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/50 hover:decoration-cyan-300/75 transition-all duration-200 break-words">$1</a>');

    return <span dangerouslySetInnerHTML={{ __html: processed }} />;
  };

  return <div className="space-y-3 sm:space-y-4 px-0 sm:px-0 w-full overflow-x-clip">{processMarkdown(cleanContent)}</div>;
};

async function getChapterData(slugPath: string[]) {
  const contentDir = path.join(process.cwd(), "content", "chapters");
  const relativePath = slugPath.join("/");
  const chapterPath = path.join(contentDir, `${relativePath}.mdx`);

  if (!fs.existsSync(chapterPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(chapterPath, "utf-8");
  const { data, content } = grayMatter(fileContents);

  const filename = String(slugPath[slugPath.length - 1]);
  const chapterNumber = data.chapter || data.chapter_number || parseInt(filename.split('-')[1]) || 0;

  const partName = String(slugPath[0] || "General");
  const formattedPart = partName.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return {
    slug: relativePath,
    title: data.title || String(filename).replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase()),
    description: data.description || "",
    content,
    number: chapterNumber,
    part: formattedPart,
    math: data.math || false,
    diagrams: data.diagrams || false,
    code: data.code || false,
    frontmatter: data,
  };
}

async function getAllChapters() {
  const contentDir = path.join(process.cwd(), "content", "chapters");
  const chapters: any[] = [];

  async function collectChapters(dir: string, basePath: string = "") {
    const items = fs.readdirSync(dir);

    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        await collectChapters(fullPath, basePath ? `${basePath}/${item}` : item);
      } else if (item.endsWith(".mdx")) {
        const slug = basePath ? `${basePath}/${item.replace(".mdx", "")}` : item.replace(".mdx", "");
        try {
          const chapterData = await getChapterData(slug.split('/'));
          if (chapterData) {
            chapters.push(chapterData);
          }
        } catch (e) {
          // Skip invalid files
        }
      }
    }
  }

  if (fs.existsSync(contentDir)) {
    await collectChapters(contentDir);
  }

  return chapters.sort((a, b) => a.number - b.number);
}

export async function generateStaticParams() {
  const contentDir = path.join(process.cwd(), "content", "chapters");
  const chapters: string[] = [];

  async function collectChapters(dir: string, basePath: string = "") {
    const items = fs.readdirSync(dir);

    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        await collectChapters(fullPath, basePath ? `${basePath}/${item}` : item);
      } else if (item.endsWith(".mdx")) {
        const slug = basePath ? `${basePath}/${item.replace(".mdx", "")}` : item.replace(".mdx", "");
        chapters.push(slug);
      }
    }
  }

  if (fs.existsSync(contentDir)) {
    await collectChapters(contentDir);
  }

  return chapters.map((slug) => ({
    slug: slug.split('/'),
  }));
}

// Native MDX page component
export default async function MDXChapterPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  const chapter = await getChapterData(slug);

  if (!chapter) {
    notFound();
  }

  const allChapters = await getAllChapters();
  const currentIndex = allChapters.findIndex((c) => c.slug === chapter.slug);
  const prevChapter = currentIndex > 0 ? allChapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null;

  // Read the MDX content directly
  const contentDir = path.join(process.cwd(), "content", "chapters");
  const relativePath = slug.join("/");
  const chapterPath = path.join(contentDir, `${relativePath}.mdx`);

  // For now, render the content as a preformatted text block
  // In a proper implementation, you would use native MDX compilation here
  return (
    <MDXProvider>
      <ChapterHeader
        chapterNumber={chapter.number}
        title={chapter.title}
        subtitle={chapter.description}
      />

      {/* MDX Content with proper component rendering */}
      <div className="prose prose-invert max-w-none mb-4 sm:mb-16 px-0 sm:px-2 lg:px-6">
        <MDXContentRenderer content={chapter.content} />
      </div>

      {/* Chapter Navigation */}
      <div className="relative">
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-cyan-500 to-magenta-500 mb-8"></div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          {prevChapter ? (
            <div className="w-full sm:w-auto">
              <a
                href={`/chapters/${prevChapter.slug}`}
                className="group flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 futuristic-card hover:border-cyan-500/40 transition-all duration-300 w-full sm:w-auto"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors flex-shrink-0" />
                <div className="text-left min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-semibold text-cyan-400 uppercase tracking-wider">Previous</p>
                  <p className="text-sm sm:text-lg text-gray-300 group-hover:text-white transition-colors line-clamp-2">{prevChapter.title}</p>
                </div>
              </a>
            </div>
          ) : (
            <div className="w-full sm:w-auto" />
          )}

          {nextChapter ? (
            <div className="w-full sm:w-auto">
              <a
                href={`/chapters/${nextChapter.slug}`}
                className="group flex items-center space-x-2 sm:space-x-3 p-3 sm:p-4 futuristic-card hover:border-magenta-500/40 transition-all duration-300 w-full sm:w-auto"
              >
                <div className="text-right min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-semibold text-magenta-400 uppercase tracking-wider">Next</p>
                  <p className="text-sm sm:text-lg text-gray-300 group-hover:text-white transition-colors line-clamp-2">{nextChapter.title}</p>
                </div>
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-magenta-400 group-hover:text-magenta-300 transition-colors flex-shrink-0" />
              </a>
            </div>
          ) : (
            <div className="w-full sm:w-auto" />
          )}
        </div>
      </div>

      <div className="mt-8 sm:mt-12 text-center">
        <a
          href="/chapters"
          className="group inline-flex items-center justify-center space-x-2 sm:space-x-3 px-4 sm:px-6 py-2 sm:py-3 futuristic-card hover:border-cyan-500/40 transition-all duration-300 w-full sm:w-auto"
        >
          <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 group-hover:animate-pulse flex-shrink-0" />
          <span className="text-sm sm:text-base text-gray-300 group-hover:text-white transition-colors">Back to Chapters</span>
          <CircuitBoard className="w-4 h-4 sm:w-5 sm:h-5 text-magenta-400 group-hover:animate-pulse flex-shrink-0" />
        </a>
      </div>
    </MDXProvider>
  );
}