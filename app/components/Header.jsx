import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-gray-900 shadow-sm px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-white">Jeanard Alabe</h1>
      <nav className="flex gap-6 text-white font-medium">
        <Link href="/" className="hover:text-blue-600 transition">Home</Link>
        <Link href="/blog" className="hover:text-blue-600 transition">Blog</Link>
        <Link href="/contact" className="hover:text-blue-600 transition">Contact</Link>
      </nav>
    </header>
  );
}
