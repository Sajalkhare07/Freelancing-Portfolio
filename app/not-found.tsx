import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-x grid min-h-screen place-items-center py-32 text-center">
      <div>
        <p className="section-label mb-4">404</p>
        <h1 className="font-syne text-5xl font-extrabold">Frame Not Found</h1>
        <p className="mx-auto mt-4 max-w-md text-on-muted/70">
          This page slipped off the timeline. Head back to the main cut.
        </p>
        <Link className="mt-8 inline-flex rounded-full bg-electric-flow px-6 py-3 text-sm font-semibold text-white" href="/">
          Back Home
        </Link>
      </div>
    </main>
  );
}
