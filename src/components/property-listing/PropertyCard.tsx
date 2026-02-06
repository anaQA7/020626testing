import { useState } from "react";
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface Property {
  id: string;
  title: string;
  location: string;
  images: string[];
  rating: number;
  reviewCount: number;
  price: number;
  dates: string;
  type: string;
  host: string;
}

interface PropertyCardProps {
  property: Property;
  featured?: boolean;
  index?: number;
}

export function PropertyCard({ property, featured = false, index = 0 }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageDirection, setImageDirection] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImageDirection(1);
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImageDirection(-1);
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div
      className={`group cursor-pointer animate-cascade ${
        featured ? "col-span-1 sm:col-span-2 lg:col-span-3" : ""
      }`}
      style={{
        animationDelay: `${index * 80}ms`,
      }}
    >
      <div className="transition-all duration-300 hover:-translate-y-2">
        {/* Image Carousel */}
        <div
          className={`relative overflow-hidden rounded-xl bg-gray-100 mb-3 ${
            featured ? "aspect-[21/9]" : "aspect-[4/3]"
          } shadow-[0_2px_8px_rgba(0,0,0,0.08),0_8px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12),0_12px_32px_rgba(0,0,0,0.08)] border border-black/[0.04]`}
        >
          {/* Image with Animation */}
          <AnimatePresence initial={false} custom={imageDirection}>
            <motion.div
              key={currentImageIndex}
              custom={imageDirection}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute inset-0"
            >
              <img
                src={property.images[currentImageIndex]}
                alt={property.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
              >
                <ChevronLeft className="w-4 h-4 text-[#222222]" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
              >
                <ChevronRight className="w-4 h-4 text-[#222222]" />
              </button>
            </>
          )}

          {/* Wishlist Heart */}
          <button
            onClick={toggleWishlist}
            className="absolute top-3 right-3 z-10 transition-transform active:scale-95"
          >
            <motion.div
              animate={isWishlisted ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Heart
                className={`w-6 h-6 ${
                  isWishlisted
                    ? "fill-[#FF5A5F] text-[#FF5A5F]"
                    : "fill-white/80 text-white stroke-2 hover:scale-110"
                } transition-all duration-200`}
              />
            </motion.div>
          </button>

          {/* Image Dots */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {property.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setCurrentImageIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    idx === currentImageIndex
                      ? "w-6 bg-white"
                      : "w-1.5 bg-white/60 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Property Info */}
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-semibold text-[15px] text-[#222222] line-clamp-1">
              {property.location}
            </h3>
            <div className="flex items-center gap-1 flex-shrink-0">
              <Star className="w-4 h-4 fill-[#222222] text-[#222222]" />
              <span className="text-sm font-medium text-[#222222]">
                {property.rating.toFixed(2)}
              </span>
              <span className="text-sm text-[#717171]">
                ({property.reviewCount})
              </span>
            </div>
          </div>

          <p className="text-sm text-[#717171] line-clamp-1">{property.type}</p>
          <p className="text-sm text-[#717171]">{property.dates}</p>

          <div className="flex items-baseline gap-1 pt-1">
            <span className="font-mono font-semibold text-[15px] text-[#222222]">
              ${property.price}
            </span>
            <span className="text-sm text-[#717171]">night</span>
          </div>
        </div>
      </div>
    </div>
  );
}
