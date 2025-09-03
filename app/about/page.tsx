// File: app/about/page.tsx

import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-gray-800">

          {/* Judul Halaman */}
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
            Kami
          </h1>

          {/* Bagian Perkenalan dengan Foto */}
          <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
            <div className="w-48 h-48 md:w-56 md:h-56 relative rounded-full overflow-hidden shadow-lg flex-shrink-0">
              <Image
                src="/images/foto-profil.jpg" // <-- Ganti dengan nama file foto Anda!
                alt="Foto Profil [Nama Anda]"
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className="text-lg text-gray-700 text-center md:text-left">
              <p className="mb-4">
                Tukang macul yang punya pasion coding, bukan coding murni tapi mengandalkan AI
              </p>
              <p>
                Siap menjembatani pesantren atau lembaga yang punya keinginan untuk memiliki Sistem Informasi Lembaga yang bisa Custom
              </p>
            </div>
          </div>

          {/* Bagian Keahlian */}
          <div className="bg-gray-100 p-8 rounded-lg shadow-inner">
            <h2 className="text-3xl font-bold text-center mb-8">
              Cakupan
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-center">
              <li className="bg-white p-3 rounded-md shadow-sm">HTML & CSS</li>
              <li className="bg-white p-3 rounded-md shadow-sm">JavaScript</li>
              <li className="bg-white p-3 rounded-md shadow-sm">TypeScript</li>
              <li className="bg-white p-3 rounded-md shadow-sm">React & Next.js</li>
              <li className="bg-white p-3 rounded-md shadow-sm">Node.js</li>
              <li className="bg-white p-3 rounded-md shadow-sm">Tailwind CSS</li>
              <li className="bg-white p-3 rounded-md shadow-sm">Git & GitHub</li>
              <li className="bg-white p-3 rounded-md shadow-sm">SQL (PostgreSQL)</li>
              {/* Tambahkan atau ganti sesuai keahlian Anda */}
            </ul>
          </div>

        </div>
      </div>
    </main>
  );
}