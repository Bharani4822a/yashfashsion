import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Newsletter } from "@/components/Newsletter";
import { ChevronRight } from "lucide-react";

const womenProducts = [
  {
    id: 1,
    name: "Floral Print Maxi Dress",
    brand: "SoulStyle",
    price: 1999,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
    rating: 4.6,
    reviews: 234,
    isNew: true,
  },
  {
    id: 2,
    name: "Casual Denim Jacket",
    brand: "Urban Chic",
    price: 1799,
    originalPrice: 2499,
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop",
    rating: 4.4,
    reviews: 189,
  },
  {
    id: 3,
    name: "Elegant Silk Blouse",
    brand: "Elegance",
    price: 1299,
    originalPrice: 1899,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=500&fit=crop",
    rating: 4.7,
    reviews: 156,
    isNew: true,
  },
  {
    id: 4,
    name: "High-Waist Palazzo Pants",
    brand: "Trend Hub",
    price: 1499,
    originalPrice: 2199,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop",
    rating: 4.5,
    reviews: 203,
  },
  {
    id: 5,
    name: "Bohemian Embroidered Top",
    brand: "Boho Vibes",
    price: 999,
    originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&h=500&fit=crop",
    rating: 4.3,
    reviews: 145,
  },
  {
    id: 6,
    name: "Pleated Midi Skirt",
    brand: "SoulStyle",
    price: 1199,
    originalPrice: 1799,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aeae?w=400&h=500&fit=crop",
    rating: 4.6,
    reviews: 178,
    isNew: true,
  },
  {
    id: 7,
    name: "Cotton Kurta Set",
    brand: "Ethnic Roots",
    price: 1599,
    originalPrice: 2299,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop",
    rating: 4.8,
    reviews: 267,
  },
  {
    id: 8,
    name: "Relaxed Fit Joggers",
    brand: "Active Soul",
    price: 899,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop",
    rating: 4.4,
    reviews: 198,
  },
];

const womenCategories = [
  { name: "Dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop", count: 245 },
  { name: "Tops & Blouses", image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=300&h=300&fit=crop", count: 312 },
  { name: "Ethnic Wear", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&h=300&fit=crop", count: 189 },
  { name: "Jeans & Pants", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=300&fit=crop", count: 156 },
  { name: "Activewear", image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=300&h=300&fit=crop", count: 98 },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=300&h=300&fit=crop", count: 234 },
];

const Women = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative h-[300px] md:h-[400px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&h=600&fit=crop"
            alt="Women's Collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
            <div className="container">
              <div className="max-w-lg text-white">
                <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full mb-4">
                  NEW ARRIVALS
                </span>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Women's Collection</h1>
                <p className="text-lg text-white/80 mb-6">
                  Discover the latest trends in women's fashion. From casual to ethnic wear.
                </p>
                <button className="btn-primary">
                  Shop Now
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Breadcrumb */}
        <div className="container py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <a href="/" className="hover:text-primary">Home</a>
            <ChevronRight size={14} />
            <span className="text-foreground font-medium">Women</span>
          </nav>
        </div>

        {/* Categories */}
        <section className="container py-8">
          <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {womenCategories.map((category) => (
              <a
                key={category.name}
                href="#"
                className="group relative rounded-xl overflow-hidden aspect-square"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-semibold">{category.name}</h3>
                  <p className="text-sm text-white/70">{category.count} Products</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="container py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Trending Now</h2>
            <a href="#" className="text-primary font-medium hover:underline flex items-center gap-1">
              View All <ChevronRight size={16} />
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {womenProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* Promo Banner */}
        <section className="container py-8">
          <div className="relative rounded-2xl overflow-hidden h-[200px] md:h-[280px]">
            <img
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&h=400&fit=crop"
              alt="Sale Banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/50 flex items-center">
              <div className="container">
                <div className="max-w-md text-white">
                  <h3 className="text-3xl md:text-4xl font-bold mb-2">End of Season Sale</h3>
                  <p className="text-lg mb-4 text-white/90">Up to 60% off on selected items</p>
                  <button className="bg-white text-primary font-semibold px-6 py-3 rounded-full hover:bg-white/90 transition-colors">
                    Shop Sale
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Newsletter />
      </main>

      <Footer />
    </div>
  );
};

export default Women;
