// File: app/contact/page.tsx

export default function ContactPage() {
  return (
    <main className="bg-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto text-gray-800">

          {/* Judul Halaman */}
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">
            Hubungi Saya
          </h1>
          <p className="text-lg text-gray-700 text-center mb-12">
            Punya pertanyaan atau tertarik untuk bekerja sama? <br /> Silakan isi formulir di bawah ini.
          </p>

          {/* Formulir Kontak */}
          <form 
            action="https://formspree.io/f/mnnbbnop" // <-- GANTI DENGAN ID ANDA
            method="POST"
            className="bg-gray-100 p-8 rounded-lg shadow-md space-y-6"
          >
            <div>
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                Nama
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                Pesan
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              ></textarea>
            </div>

            <div className="text-center">
              <button 
                type="submit"
                className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors duration-300"
              >
                Kirim Pesan
              </button>
            </div>
          </form>

        </div>
      </div>
    </main>
  );
}