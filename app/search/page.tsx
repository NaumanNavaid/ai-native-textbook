"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Search, FileText, Clock } from "lucide-react";

interface SearchResult {
  slug: string;
  title: string;
  description: string;
  content: string;
  snippet: string;
  part: string;
  chapterNumber: number;
}

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [allChapters, setAllChapters] = useState<SearchResult[]>([]);

  // Load all chapters on mount
  useEffect(() => {
    const loadChapters = async () => {
      try {
        const response = await fetch("/api/chapters");
        const chapters = await response.json();
        setAllChapters(chapters);
      } catch (error) {
        console.error("Error loading chapters:", error);
      }
    };
    loadChapters();
  }, []);

  // Perform search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const performSearch = async () => {
      setIsSearching(true);
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
        const results = await response.json();
        setSearchResults(results);
      } catch (error) {
        console.error("Error searching:", error);
        // Fallback to client-side search
        const query = searchQuery.toLowerCase();
        const filtered = allChapters.filter(
          (chapter) =>
            chapter.title.toLowerCase().includes(query) ||
            chapter.description.toLowerCase().includes(query) ||
            chapter.content.toLowerCase().includes(query)
        );
        setSearchResults(filtered);
      }
      setIsSearching(false);
    };

    const timeoutId = setTimeout(performSearch, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery, allChapters]);

  const highlightedText = (text: string, query: string) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="bg-sky-blue text-neon-blue px-0.5 rounded font-mono">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="max-w-none mx-auto px-0">
      <header className="mb-6 sm:mb-8 px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-carbon-black mb-3 sm:mb-4 font-mono leading-tight">
          Search
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-dark-gray">
          Find what you're looking for in the Physical AI textbook
        </p>
      </header>

      {/* Search Input */}
      <div className="relative mb-6 sm:mb-8 px-4 sm:px-6">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 sm:h-5 sm:w-5 text-neon-blue" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search chapters, concepts, code examples..."
          className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 text-base sm:text-lg border border-light-gray rounded-lg sm:rounded-xl focus:ring-2 focus:ring-neon-blue focus:border-neon-blue bg-white text-carbon-black font-mono"
        />
        {isSearching && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-neon-blue"></div>
          </div>
        )}
      </div>

      {/* Search Results */}
      <div className="space-y-4">
        {searchQuery && !isSearching && (
          <p className="text-sm text-gray-400 font-mono">
            Found {searchResults.length} result{searchResults.length !== 1 ? "s" : ""} for "{searchQuery}"
          </p>
        )}

        {searchResults.map((result, index) => (
          <Link
            key={result.slug}
            href={`/chapters/${result.slug}`}
            className="block nm-card p-6 hover:shadow-lg transition-all duration-200 nm-hover-lift"
          >
            <div className="flex items-start space-x-3">
              <FileText className="w-5 h-5 text-neon-blue mt-1 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="nm-tech-label">
                    Chapter {result.chapterNumber}
                  </span>
                  <span className="text-sm text-gray-400 font-mono">
                    • {result.part}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-carbon-black mb-1 hover:text-neon-blue transition-colors font-mono">
                  {highlightedText(result.title, searchQuery)}
                </h3>
                <p className="text-dark-gray mb-2 line-clamp-2">
                  {highlightedText(result.description, searchQuery)}
                </p>
                {result.snippet && (
                  <p className="text-sm text-gray-400">
                    ...{highlightedText(result.snippet, searchQuery)}...
                  </p>
                )}
              </div>
            </div>
          </Link>
        ))}

        {searchQuery && !isSearching && searchResults.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-lg text-dark-gray mb-2 font-mono">
              No results found for "{searchQuery}"
            </p>
            <p className="text-sm text-gray-400 font-mono">
              Try different keywords or browse the chapters
            </p>
          </div>
        )}
      </div>

      {/* Popular Searches */}
      {!searchQuery && allChapters.length > 0 && (
        <div className="mt-12">
          <h3 className="text-lg font-semibold text-carbon-black mb-4 font-mono">
            Popular Topics
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              "ROS 2",
              "Gazebo",
              "SLAM",
              "Computer Vision",
              "Path Planning",
              "VLA Models",
              "Humanoid Robotics",
              "Digital Twins",
              "Isaac Sim",
              "Sensor Fusion",
            ].map((topic) => (
              <button
                key={topic}
                onClick={() => setSearchQuery(topic)}
                className="px-3 py-1 text-sm nm-card text-dark-gray hover:text-neon-blue hover:shadow-md transition-all duration-200 font-mono"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}