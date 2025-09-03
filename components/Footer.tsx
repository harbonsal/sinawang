// File: components/Footer.tsx

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-6">
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Bagian Kiri: Copyright */}
        <div>
          <p>&copy; 2025 sinawang. Semua Hak Cipta Dilindungi.</p>
        </div>

        {/* Bagian Kanan: Link Sosial Media */}
        <div className="flex space-x-4">
          <a 
            href="https://github.com/username-anda" // <-- Ganti dengan link GitHub Anda
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a 
            href="https://linkedin.com/in/username-anda" // <-- Ganti dengan link LinkedIn Anda
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}