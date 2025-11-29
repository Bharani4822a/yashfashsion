import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  {
    id: 1,
    title: "NEW ARRIVALS",
    subtitle: "Fresh Styles for the Season",
    description: "Discover the latest trends in fashion",
    cta: "Shop Now",
    bgColor: "from-amber-50 to-orange-50",
    textColor: "text-foreground",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80",
  },
  {
    id: 2,
    title: "SUMMER SALE",
    subtitle: "Up to 60% Off",
    description: "Grab your favorites before they're gone",
    cta: "Explore Deals",
    bgColor: "from-rose-50 to-pink-50",
    textColor: "text-foreground",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80",
  },
  {
    id: 3,
    title: "STREETWEAR",
    subtitle: "Urban Collection",
    description: "Express yourself with bold statement pieces",
    cta: "View Collection",
    bgColor: "from-slate-100 to-gray-100",
    textColor: "text-foreground",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
  },
];

export const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % banners.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);

  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentSlide ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"
            }`}
          >
            <div className={`h-full bg-gradient-to-r ${banner.bgColor}`}>
              <div className="container h-full">
                <div className="grid lg:grid-cols-2 gap-8 h-full items-center py-12">
                  {/* Content */}
                  <div className={`${banner.textColor} space-y-4 md:space-y-6 z-10`}>
                    <span className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                      {banner.subtitle}
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight">
                      {banner.title}
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-md">
                      {banner.description}
                    </p>
                    <button className="btn-primary inline-flex items-center gap-2 group">
                      {banner.cta}
                      <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
                    </button>
                  </div>

                  {/* Image */}
                  <div className="hidden lg:flex justify-center items-center">
                    <div className="relative">
                      <div className="absolute -inset-4 bg-primary/10 rounded-full blur-3xl"></div>
                      <img
                        src={banner.image}
                        alt={banner.title}
                        className="relative w-[400px] h-[400px] object-cover rounded-2xl shadow-2xl"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm shadow-lg hover:bg-background transition-colors z-20"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm shadow-lg hover:bg-background transition-colors z-20"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-primary w-8" : "bg-foreground/30 hover:bg-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};
