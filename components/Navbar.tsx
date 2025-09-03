// File: components/Navbar.tsx
import Link from 'next/link';

// Perhatikan "export default", ini penting agar komponen bisa diimpor
export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Bagian Kiri: Nama/Logo */}
        <Link href="/" className="text-xl font-bold hover:text-gray-300 transition-colors">
          sinawang
        </Link>

        {/* Bagian Kanan: Menu Navigasi */}
        <ul className="flex items-center space-x-6">
          <li>
            <Link href="/" className="hover:text-gray-300 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-gray-300 transition-colors">
              Tentang Saya
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-gray-300 transition-colors">
              Kontak
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}