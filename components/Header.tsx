import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between p-4">
        <Link href="/" className="text-lg font-bold">
          Nom de l&apos;application
        </Link>
        <ul className="flex gap-4">
          <li>
            <Link href="/" className="hover:underline">
              Accueil
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
