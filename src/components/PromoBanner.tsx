import { ArrowRight } from "lucide-react";

export const PromoBanner = () => {
  return (
    <section className="py-8">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {/* Banner 1 */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-100 to-orange-100 p-6 md:p-8 group cursor-pointer">
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-foreground text-background text-xs font-bold rounded-full mb-3">
                LIMITED TIME
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Flat 50% Off</h3>
              <p className="text-muted-foreground mb-4">On all winter collection</p>
              <button className="inline-flex items-center gap-2 font-semibold text-primary group-hover:gap-3 transition-all">
                Shop Now <ArrowRight size={18} />
              </button>
            </div>
            <div className="absolute right-0 bottom-0 w-40 h-40 md:w-56 md:h-56 opacity-20">
              <svg viewBox="0 0 200 200" className="w-full h-full fill-primary">
                <circle cx="100" cy="100" r="100" />
              </svg>
            </div>
          </div>

          {/* Banner 2 */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 p-6 md:p-8 group cursor-pointer">
            <div className="relative z-10 text-primary-foreground">
              <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full mb-3">
                NEW ARRIVALS
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Sneaker Drop</h3>
              <p className="text-slate-300 mb-4">Exclusive collection just landed</p>
              <button className="inline-flex items-center gap-2 font-semibold text-primary-foreground group-hover:gap-3 transition-all">
                Explore <ArrowRight size={18} />
              </button>
            </div>
            <div className="absolute right-4 bottom-4 w-32 h-32 md:w-48 md:h-48">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80"
                alt="Sneakers"
                className="w-full h-full object-contain transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
