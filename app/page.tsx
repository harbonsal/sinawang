// File: app/page.tsx

// 1. Impor ProjectCard dan projectData di bagian atas file
import ProjectCard from "@/components/ProjectCard";
import { projectData } from "@/data/projects";

export default function HomePage() {
  return (
    <main>
      {/* ======================= HERO SECTION (SESUDAH) ======================= */}
<section className="bg-gray-900 text-white">
  {/* Nilai padding diubah dari py-24 menjadi py-16 agar lebih ramping */}
  <div className="container mx-auto flex flex-col items-center px-6 py-10 text-center">
    <h1 className="text-4xl font-extrabold leading-snug md:text-6xl">
      SINAWANG
    </h1>
    <p className="mt-4 text-lg text-gray-300 md:text-xl">
      Koleksi Web Kebutuhan Pesantren dan Sekolah
    </p>
    {/* Blok div yang berisi tombol di bawah ini dihapus seluruhnya */}
  </div>
</section>

      {/* ======================= PROJECTS SECTION (Kita ubah bagian ini) ======================= */}
      <section id="projects" className="bg-white py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-center text-4xl font-bold text-gray-800 mb-12">
            aneka web
          </h2>

          {/* 2. Ganti div placeholder dengan kode di bawah ini */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Kita gunakan .map() untuk membuat satu ProjectCard untuk setiap item di projectData */}
            {projectData.map((project) => (
              <ProjectCard
                key={project.slug}
                slug={project.slug}
                title={project.title}
                description={project.description}
                imageUrl={project.imageUrl}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}