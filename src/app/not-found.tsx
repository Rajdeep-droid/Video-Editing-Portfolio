import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center gap-8 px-[4vw] text-center">
      <span className="label text-signal">Error 404 — Missing footage</span>
      <h1 className="display text-[18vw] md:text-[12vw]">Lost frame</h1>
      <Link href="/" className="label border-b border-paper pb-1 text-paper">
        Back to the reel
      </Link>
    </section>
  );
}
