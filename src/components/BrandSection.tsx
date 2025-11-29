const brands = [
  { name: "Marvel", logo: "🦸" },
  { name: "DC Comics", logo: "🦇" },
  { name: "Disney", logo: "🏰" },
  { name: "Star Wars", logo: "⭐" },
  { name: "Harry Potter", logo: "⚡" },
  { name: "Friends", logo: "☕" },
];

export const BrandSection = () => {
  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Official Merchandise</h2>
          <p className="text-muted-foreground">Your favorite fandoms, officially licensed</p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-6">
          {brands.map((brand, index) => (
            <div
              key={brand.name}
              className="flex flex-col items-center justify-center p-6 bg-background rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform">
                {brand.logo}
              </span>
              <span className="text-sm font-semibold text-center">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
