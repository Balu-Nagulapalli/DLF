import { useState } from 'react';
import { galleryImages } from '../../data/mockData';
import { X, Clock, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const imageUrls = [
  'https://images.unsplash.com/photo-1771909713106-86b9a412964a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2xsZXliYWxsJTIwbWF0Y2glMjBhY3Rpb258ZW58MXx8fHwxNzc1NjYzMDI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1764152109805-818eafcd2a75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2xsZXliYWxsJTIwdGVhbSUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3NTY2MzAyOHww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1728971121275-1ce0570becff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2xsZXliYWxsJTIwc2VydmV8ZW58MXx8fHwxNzc1NjYzMDI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1728971124746-607ba6d3fff0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2xsZXliYWxsJTIwYmxvY2t8ZW58MXx8fHwxNzc1NjYzMDI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1644437436509-6be4ab173e0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2xsZXliYWxsJTIwY3Jvd2R8ZW58MXx8fHwxNzc1NjYzMDI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1622455373881-62836f4708d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2xsZXliYWxsJTIwc3Vuc2V0fGVufDF8fHx8MTc3NTY2MzAyOXww&ixlib=rb-4.1.0&q=80&w=1080',
];

export function GalleryScreen() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <div className="px-4 py-6">
      <div className="mb-6">
        <h2 className="text-2xl text-[var(--vb-dark-green)] mb-1">Live Gallery</h2>
        <p className="text-gray-600 text-sm flex items-center gap-2">
          <Camera className="w-4 h-4" />
          Latest moments from the tournament
        </p>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 gap-3 pb-4">
        {galleryImages.map((image, index) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => setSelectedImage(index)}
            className="relative aspect-square rounded-xl overflow-hidden shadow-md cursor-pointer group"
          >
            <img
              src={imageUrls[index]}
              alt={image.caption}
              className="w-full h-full object-cover transition-transform group-hover:scale-110"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                <p className="text-xs mb-1 line-clamp-2">{image.caption}</p>
                <div className="flex items-center gap-2 text-xs text-white/80">
                  <Clock className="w-3 h-3" />
                  {image.timestamp}
                </div>
              </div>
            </div>

            {/* Caption for Mobile */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2 md:hidden">
              <p className="text-white text-xs line-clamp-1">{image.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Full Screen Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[100] flex flex-col"
            onClick={() => setSelectedImage(null)}
          >
            <div className="flex items-center justify-between p-4">
              <div className="text-white">
                <p className="text-sm mb-1">{galleryImages[selectedImage].caption}</p>
                <p className="text-xs text-white/70">{galleryImages[selectedImage].matchLabel}</p>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center p-4">
              <motion.img
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                src={imageUrls[selectedImage]}
                alt={galleryImages[selectedImage].caption}
                className="max-w-full max-h-full object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            <div className="p-4 text-center text-white/60 text-sm">
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                {galleryImages[selectedImage].timestamp}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
