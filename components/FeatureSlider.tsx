// File: components/FeatureSlider.tsx

'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface Feature {
  title: string;
  description: string;
  visual: string;
}

interface FeatureSliderProps {
  features: Feature[];
}

// Fungsi bantuan untuk mengubah URL YouTube biasa menjadi URL embed
const getYouTubeEmbedUrl = (url: string): string | null => {
  let videoId = null;
  // Mencocokkan format URL youtube.com/watch?v=, youtu.be/, dan SEKARANG /shorts/
  const urlMatch = url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/);
  if (urlMatch && urlMatch[2].length === 11) {
    videoId = urlMatch[2];
  }

  return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
};


export default function FeatureSlider({ features }: FeatureSliderProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <Swiper
        modules={[Navigation, Pagination, A11y]}
        spaceBetween={50}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
      >
        {features.map((feature, index) => {
          const embedUrl = getYouTubeEmbedUrl(feature.visual);

          return (
            <SwiperSlide key={index}>
              <div className="bg-gray-100 p-6 rounded-lg text-center">

                {embedUrl ? (
                  <div className="aspect-video w-full">
                    <iframe
                      className="w-full h-full rounded-md bg-gray-300"
                      src={embedUrl}
                      title={feature.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                ) : (
                  <video
                    className="w-full h-auto rounded-md mb-4 bg-gray-300"
                    src={feature.visual}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                )}

                <h3 className="text-2xl font-bold text-gray-800 mt-4 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}