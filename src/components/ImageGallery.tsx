import { motion, AnimatePresence } from 'framer-motion';
import { ImageRecord } from '../types';
import { ImageCard } from './ImageCard';

interface ImageGalleryProps {
  images: ImageRecord[];
  onImageDeleted: (id: string) => void;
}

export function ImageGallery({ images, onImageDeleted }: ImageGalleryProps) {
  if (images.length === 0) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="mt-16"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-display font-semibold text-white">
            Your Images
          </h2>
          <p className="text-white/60 text-sm mt-1">
            {images.length} image{images.length !== 1 ? 's' : ''} processed
          </p>
        </div>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {images.map((image) => (
            <ImageCard
              key={image.id}
              image={image}
              onDelete={() => onImageDeleted(image.id)}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
