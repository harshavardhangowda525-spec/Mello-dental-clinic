import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-svh flex-col items-start justify-center gap-8">
      <h1 className="display">This page isn’t here.</h1>
      <Link href="/" className="btn btn-dark">Back to Mello Dentistry</Link>
    </main>
  );
}
