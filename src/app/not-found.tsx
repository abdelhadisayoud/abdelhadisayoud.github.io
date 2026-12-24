import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-32">
      <p className="eyebrow text-accent">404</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">This page doesn&apos;t exist.</h1>
      <Link href="/" className="btn btn-acc mt-8">
        Back to the home page
      </Link>
    </div>
  );
}
