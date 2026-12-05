import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-32">
      <p className="eyebrow text-accent dark:text-accent-dark">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
      <Link href="/" className="mt-6 inline-block underline underline-offset-4">Back to the home page</Link>
    </div>
  );
}
