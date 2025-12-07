import { MDXProvider } from "@/components/MDXProvider";

export default function ChapterLayout({
  children,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string[] }>;
}) {
  return (
    <MDXProvider>
      {children}
    </MDXProvider>
  );
}