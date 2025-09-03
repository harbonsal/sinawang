// File: components/ProjectCard.tsx
import Link from 'next/link';
import Image from 'next/image';

// We define the types of data (props) this component will receive
interface ProjectCardProps {
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
}

export default function ProjectCard({ slug, title, description, imageUrl }: ProjectCardProps) {
  return (
    // The main container for the card
    <div className="border border-gray-200 rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
      <Link href={`/projects/${slug}`}>
        {/* Image container */}
        <div className="relative h-48 w-full">
          <Image
            src={imageUrl}
            alt={`Thumbnail for ${title}`}
            fill
            className="bg-gray-300 object-cover"
          />
        </div>

        {/* Text content container */}
        <div className="p-4">
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-gray-700 text-sm mb-4">{description}</p>
          <span className="text-blue-600 font-semibold hover:underline">
            Lihat Detail →
          </span>
        </div>
      </Link>
    </div>
  );
}