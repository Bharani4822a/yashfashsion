import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { ChevronRight } from "lucide-react";

const menProducts = [
  {
    id: 1,
    name: "Classic Fit Cotton Polo",
    brand: "SoulStyle Originals",
    image: "https://images.unsplash.com/photo-1625910513413-5fc45f27f3aa?w=400",
    price: 899,
    originalPrice: 1499,
    discount: 40,
    rating: 4.5,
    reviews: 234,
  },
  {
    id: 2,
    name: "Slim Fit Denim Jeans",
    brand: "Urban Edge",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
    price: 1299,
    originalPrice: 1999,
    discount: 35,
    rating: 4.3,
    reviews: 189,
  },
  {
    id: 3,
    name: "Graphic Print T-Shirt",
    brand: "Pop Culture",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400",
    price: 599,
    originalPrice: 999,
    discount: 40,
    rating: 4.6,
    reviews: 312,
  },
  {
    id: 4,
    name: "Casual Chino Pants",
    brand: "SoulStyle Basics",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400",
    price: 1099,
    originalPrice: 1799,
    discount: 39,
    rating: 4.4,
    reviews: 156,
  },
  {
    id: 5,
    name: "Hooded Sweatshirt",
    brand: "Street Wear",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
    price: 1199,
    originalPrice: 1899,
    discount: 37,
    rating: 4.7,
    reviews: 278,
  },
  {
    id: 6,
    name: "Formal Oxford Shirt",
    brand: "Classic Collection",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400",
    price: 1399,
    originalPrice: 2199,
    discount: 36,
    rating: 4.5,
    reviews: 145,
  },
  {
    id: 7,
    name: "Sports Track Pants",
    brand: "Active Wear",
    image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=400",
    price: 899,
    originalPrice: 1499,
    discount: 40,
    rating: 4.3,
    reviews: 198,
  },
  {
    id: 8,
    name: "Leather Belt",
    brand: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    price: 499,
    originalPrice: 899,
    discount: 44,
    rating: 4.6,
    reviews: 267,
  },
];

const menCategories = [
  { id: 1, name: "T-Shirts", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300", count: 450 },
  { id: 2, name: "Shirts", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300", count: 280 },
  { id: 3, name: "Jeans", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300", count: 320 },
  { id: 4, name: "Hoodies", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300", count: 180 },
  { id: 5, name: "Shorts", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300", count: 150 },
  { id: 6, name: "Jackets", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300", count: 120 },
];

const Men = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative h-[300px] md:h-[400px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1200')] bg-cover bg-center opacity-40"></div>
        </div>
        <div className="relative container h-full flex items-center">
          <div className="max-w-xl text-white">
            <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full mb-4">
              MEN'S COLLECTION
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Style That Speaks
            </h1>
            <p className="text-lg text-white/80 mb-6">
              Discover the latest trends in men's fashion. From casual wear to formal attire.
            </p>
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full font-semibold transition-all hover:scale-105">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Shop By Category</h2>
              <p className="text-muted-foreground mt-1">Find what suits your style</p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              View All <ChevronRight size={20} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {menCategories.map((category) => (
              <div key={category.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl aspect-square mb-3">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="font-semibold">{category.name}</h3>
                    <p className="text-sm text-white/80">{category.count}+ Styles</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Trending Now</h2>
              <p className="text-muted-foreground mt-1">Most popular picks for men</p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              View All <ChevronRight size={20} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {menProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <button className="inline-flex items-center gap-2 text-primary font-semibold">
              View All Products <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-8 min-h-[250px] group">
              <div className="relative z-10">
                <span className="text-primary font-semibold">LIMITED TIME</span>
                <h3 className="text-3xl font-bold text-white mt-2 mb-4">Flat 50% Off</h3>
                <p className="text-white/70 mb-6">On all graphic tees and casual wear</p>
                <button className="bg-white text-slate-900 px-6 py-2 rounded-full font-semibold hover:bg-primary hover:text-white transition-colors">
                  Shop Now
                </button>
              </div>
              <div className="absolute right-0 bottom-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors"></div>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900 to-slate-900 p-8 min-h-[250px] group">
              <div className="relative z-10">
                <span className="text-blue-400 font-semibold">NEW ARRIVALS</span>
                <h3 className="text-3xl font-bold text-white mt-2 mb-4">Premium Formals</h3>
                <p className="text-white/70 mb-6">Elevate your office style</p>
                <button className="bg-white text-slate-900 px-6 py-2 rounded-full font-semibold hover:bg-blue-400 hover:text-white transition-colors">
                  Explore
                </button>
              </div>
              <div className="absolute right-0 bottom-0 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-colors"></div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Men;
