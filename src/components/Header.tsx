import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Recipe App</h1>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link href="/" className="text-gray-700 hover:text-gray-900">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/recipes/new"
                className="text-gray-700 hover:text-gray-900"
              >
                Add Recipe
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
