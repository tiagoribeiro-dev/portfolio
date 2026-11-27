import Link from "next/link";

export default function NotFound() {
  return (
    <article className="md mx-auto max-w-[820px] px-6 py-8 sm:px-12 sm:py-10">
      <h1>404: file not found</h1>
      <p>
        This file doesn&apos;t exist. Open <Link href="/">README.md</Link> or pick a project from the explorer.
      </p>
    </article>
  );
}
