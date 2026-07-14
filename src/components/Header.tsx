import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-blue-600 text-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold hover:text-blue-200">
          PostManager
        </Link>
        <nav>
          <Link
            href="/posts/new"
            className="bg-white text-blue-600 px-4 py-2 rounded font-medium hover:bg-blue-50 transition-colors"
          >
            Create Post
          </Link>
        </nav>
      </div>
    </header>
  );
}
