const categories = [
  {
    id: 1,
    name: "T-Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
    count: "500+ Styles",
  },
  {
    id: 2,
    name: "Shirts",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=80",
    count: "300+ Styles",
  },
  {
    id: 3,
    name: "Jeans",
    image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=400&q=80",
    count: "200+ Styles",
  },
  {
    id: 4,
    name: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80",
    count: "150+ Styles",
  },
  {
    id: 5,
    name: "Jackets",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80",
    count: "100+ Styles",
  },
  {
    id: 6,
    name: "Sneakers",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    count: "250+ Styles",
  },
];

export const CategorySection = () => {
  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Shop By Category</h2>
          <p className="text-muted-foreground">Find exactly what you're looking for</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="category-card group aspect-[3/4] animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20 text-primary-foreground">
                <h3 className="font-bold text-lg">{category.name}</h3>
                <p className="text-sm opacity-90">{category.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
