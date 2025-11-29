import { ProductCard } from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Classic Oversized T-Shirt",
    brand: "SoulStyle Originals",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
    price: 599,
    originalPrice: 999,
    discount: 40,
    rating: 4.5,
    reviews: 2340,
  },
  {
    id: 2,
    name: "Slim Fit Denim Jeans",
    brand: "Urban Basics",
    image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=400&q=80",
    price: 1299,
    originalPrice: 1999,
    discount: 35,
    rating: 4.3,
    reviews: 1856,
  },
  {
    id: 3,
    name: "Premium Cotton Hoodie",
    brand: "Street Culture",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80",
    price: 1499,
    originalPrice: 2499,
    discount: 40,
    rating: 4.7,
    reviews: 3210,
  },
  {
    id: 4,
    name: "Printed Casual Shirt",
    brand: "SoulStyle Originals",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=80",
    price: 899,
    originalPrice: 1499,
    discount: 40,
    rating: 4.2,
    reviews: 987,
    isNew: true,
  },
  {
    id: 5,
    name: "Graphic Print Tee",
    brand: "Pop Culture",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&q=80",
    price: 649,
    originalPrice: 999,
    discount: 35,
    rating: 4.6,
    reviews: 4521,
  },
  {
    id: 6,
    name: "Jogger Pants",
    brand: "Active Wear",
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&q=80",
    price: 999,
    originalPrice: 1599,
    discount: 37,
    rating: 4.4,
    reviews: 2156,
  },
  {
    id: 7,
    name: "Varsity Jacket",
    brand: "Street Culture",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80",
    price: 2499,
    originalPrice: 3999,
    discount: 37,
    rating: 4.8,
    reviews: 876,
  },
  {
    id: 8,
    name: "Running Sneakers",
    brand: "Sport Pro",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    price: 2999,
    originalPrice: 4499,
    discount: 33,
    rating: 4.5,
    reviews: 3456,
    isNew: true,
  },
];

export const ProductGrid = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Trending Now</h2>
            <p className="text-muted-foreground">Most popular picks this week</p>
          </div>
          <button className="hidden md:block btn-outline text-sm">
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        <div className="md:hidden mt-8 text-center">
          <button className="btn-outline text-sm">View All Products</button>
        </div>
      </div>
    </section>
  );
};
