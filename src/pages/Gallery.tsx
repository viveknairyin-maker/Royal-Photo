import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const categories = ['All', 'Wedding', 'Birthday', 'Baby', 'Candid', 'Corporate', 'Portrait']

const imageSrc = (fileName: string) => `/images/${encodeURIComponent(fileName)}`

const galleryImages = [
  { src: imageSrc('2024-03-17.jpg'), category: 'Wedding', ratio: 'landscape' },
  { src: imageSrc('2024-03-17 (1).jpg'), category: 'Wedding', ratio: 'portrait' },
  { src: imageSrc('2024-03-17 (2).jpg'), category: 'Wedding', ratio: 'landscape' },
  { src: imageSrc('2024-03-17 (3).jpg'), category: 'Baby', ratio: 'portrait' },
  { src: imageSrc('2024-03-17 (4).jpg'), category: 'Birthday', ratio: 'landscape' },
  { src: imageSrc('2024-03-17 (5).jpg'), category: 'Corporate', ratio: 'landscape' },
  { src: imageSrc('2024-03-17 (6).jpg'), category: 'Candid', ratio: 'portrait' },
  { src: imageSrc('2024-03-17 (7).jpg'), category: 'Baby', ratio: 'landscape' },
  { src: imageSrc('2024-03-17 (8).jpg'), category: 'Wedding', ratio: 'landscape' },
  { src: imageSrc('2024-03-17 (9).jpg'), category: 'Portrait', ratio: 'portrait' },
  { src: imageSrc('2024-03-17 (10).jpg'), category: 'Wedding', ratio: 'landscape' },
  { src: imageSrc('2024-03-17 (11).jpg'), category: 'Baby', ratio: 'square' },
  { src: imageSrc('2024-03-17 (12).jpg'), category: 'Wedding', ratio: 'portrait' },
  { src: imageSrc('2024-03-17 (13).jpg'), category: 'Birthday', ratio: 'landscape' },
  { src: imageSrc('2024-03-17 (14).jpg'), category: 'Wedding', ratio: 'portrait' },
  { src: imageSrc('2024-05-24.jpg'), category: 'Wedding', ratio: 'landscape' },
  { src: imageSrc('2025-09-05.jpg'), category: 'Wedding', ratio: 'square' },
  { src: imageSrc('2025-09-05 (1).jpg'), category: 'Corporate', ratio: 'landscape' },
  { src: imageSrc('2025-09-05 (2).jpg'), category: 'Wedding', ratio: 'portrait' },
  { src: imageSrc('2025-09-05 (3).jpg'), category: 'Candid', ratio: 'landscape' },
  { src: imageSrc('2025-09-05 (4).jpg'), category: 'Portrait', ratio: 'landscape' },
  { src: imageSrc('2025-09-05 (5).jpg'), category: 'Wedding', ratio: 'portrait' },
  { src: imageSrc('2025-09-05 (6).jpg'), category: 'Wedding', ratio: 'landscape' },
  { src: imageSrc('2025-09-05 (7).jpg'), category: 'Wedding', ratio: 'square' },
]

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const gridRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)

  const filteredImages =
    activeFilter === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter)

  const openLightbox = (index: number) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = ''
  }

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredImages.length)
  }

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length)
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxOpen, filteredImages.length])

  useEffect(() => {
    if (!gridRef.current) return
    const items = gridRef.current.querySelectorAll('.gallery-item')
    const ctx = gsap.context(() => {
      items.forEach((item, index) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top bottom-=50',
            toggleActions: 'play none none none',
          },
          y: 40,
          opacity: 0,
          scale: 0.95,
          duration: 0.6,
          delay: (index % 4) * 0.08,
          ease: 'power2.out',
        })
      })
    }, gridRef)
    return () => ctx.revert()
  }, [activeFilter])

  useEffect(() => {
    if (!heroRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.gallery-hero-text', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* Hero Header */}
      <section
        ref={heroRef}
        className="relative min-h-[40vh] flex items-center justify-center pt-20"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f] via-[#0f0f0f] to-[#0f0f0f]" />
        </div>
        <div className="gallery-hero-text relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-4">
            Our Portfolio
          </h1>
          <p className="text-[#bfbfbf] text-lg max-w-xl mx-auto">
            A glimpse into the moments we've captured
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-[#0f0f0f] sticky top-20 z-30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-[#d8af72] text-[#0f0f0f]'
                    : 'bg-[#2d2d2d] text-[#bfbfbf] hover:text-white hover:bg-[#3d3d3d]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-12 bg-[#0f0f0f] min-h-screen">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={gridRef} className="gallery-grid">
            {filteredImages.map((img, i) => (
              <div
                key={`${img.src}-${activeFilter}`}
                className="gallery-item relative group overflow-hidden rounded-lg cursor-pointer"
                onClick={() => openLightbox(i)}
              >
                {/* 📸 REPLACE IMAGE: Gallery grid image — portfolio sample by category, suggested ratio based on card orientation */}
                <img
                  src={img.src}
                  data-replace={`gallery-grid-${i + 1}`}
                  alt={img.category}
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#0f0f0f]/0 group-hover:bg-[#0f0f0f]/60 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <div className="w-12 h-12 rounded-full bg-[#d8af72] flex items-center justify-center">
                      <ZoomIn className="w-5 h-5 text-[#0f0f0f]" />
                    </div>
                  </div>
                </div>
                {/* Category Tag */}
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="px-3 py-1 bg-[#0f0f0f]/80 text-[#d8af72] text-xs rounded-full">
                    {img.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0f0f0f] border-t border-[#2d2d2d]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">
            Love what you see?
          </h2>
          <p className="text-[#bfbfbf] mb-8">
            Let's create something beautiful together.
          </p>
          <a href="/contact" className="btn-primary">
            Book Now
          </a>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-sm flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#2d2d2d] flex items-center justify-center text-white hover:bg-[#d8af72] hover:text-[#0f0f0f] transition-all duration-300 z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              goPrev()
            }}
            className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-[#2d2d2d] flex items-center justify-center text-white hover:bg-[#d8af72] hover:text-[#0f0f0f] transition-all duration-300 z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image */}
          <div
            className="max-w-[90vw] max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 📸 REPLACE IMAGE: Lightbox full view — selected portfolio image, suggested ratio keep original */}
            <img
              src={filteredImages[currentIndex].src}
              data-replace="gallery-lightbox-active"
              alt={filteredImages[currentIndex].category}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />
          </div>

          {/* Next */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              goNext()
            }}
            className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-[#2d2d2d] flex items-center justify-center text-white hover:bg-[#d8af72] hover:text-[#0f0f0f] transition-all duration-300 z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#bfbfbf] text-sm">
            {currentIndex + 1} / {filteredImages.length}
          </div>
        </div>
      )}
    </>
  )
}
