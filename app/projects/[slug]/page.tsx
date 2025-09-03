// File: app/projects/[slug]/page.tsx

import Link from 'next/link';
import { projectData } from '@/data/projects';
import FeatureSlider from '@/components/FeatureSlider';

// Tambahkan kata kunci "async" di sini
export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projectData.find(p => p.slug === params.slug);

  if (!project) {
    return (
      <div className="container mx-auto text-center py-20">
        <h1 className="text-4xl font-bold mb-4">Proyek Tidak Ditemukan</h1>
        <Link href="/" className="text-blue-600 hover:underline">
          ← Kembali ke Halaman Utama
        </Link>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-6 py-12">
      <h1 className="text-center text-4xl md:text-5xl font-bold text-gray-800 mb-4">
        {project.title}
      </h1>
      <p className="text-center text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
        {project.description}
      </p>

      <FeatureSlider features={project.features} />

      <div className="text-center mt-12">
        <Link href="/" className="text-blue-600 hover:underline text-lg">
          ← Kembali ke Semua Proyek
        </Link>
      </div>
    </main>
  );
}