import { MarkdownView } from "@/components/ide/MarkdownView";
import { getDoc } from "@/lib/files";

export default function Home() {
  const doc = getDoc("/")!;
  return <MarkdownView html={doc.html} />;
}
