// File: app/page.tsx

// 1. Impor ProjectCard dan projectData di bagian atas file
import ProjectCard from "@/components/ProjectCard";
import { projectData } from "@/data/projects";

export default function HomePage() {
  return (
    <main>
      {/* ======================= HERO SECTION (Tetap sama) ======================= */}
      <section className="bg-gray-900 text-white">
        <div className="container mx-auto flex flex-col items-center px-6 py-24 text-center">
          <h1 className="text-4xl font-extrabold leading-snug md:text-6xl">
            SINAWANG
          </h1>
          <p className="mt-4 text-lg text-gray-300 md:text-xl">
            Koleksi Web Kebutuhan Pesantren dan Sekolah
          </p>
          <div className="mt-8">
            <a
              href="#projects"
              className="rounded-full bg-white px-8 py-3 font-bold text-gray-900 transition-transform duration-300 hover:scale-105"
            >
              Contoh Web
            </a>
          </div>
        </div>
      </section>

      {/* ======================= PROJECTS SECTION (Kita ubah bagian ini) ======================= */}
      <section id="projects" className="bg-white py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-center text-4xl font-bold text-gray-800 mb-12">
            daftar aneka web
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