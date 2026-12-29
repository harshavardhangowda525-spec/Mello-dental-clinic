import Link from "next/link";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <main id="main" className="on-navy grain relative grid min-h-svh place-items-center bg-navy text-white">
      <div className="wrap relative z-10 py-40">
        <h1 className="h-sec max-w-[14ch]">This page isn’t here.</h1>
        <p className="mt-6 max-w-md text-white/75">The link may be old or mistyped. Everything about the clinic is on the home page.</p>
        <Link href="/" className="btn btn-gold mt-10">Go to the home page</Link>
      </div>
    </main>
  );
}
