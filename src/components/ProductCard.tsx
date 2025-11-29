import { Heart, Star, ShoppingBag } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  id: number;
  name: string;
  brand: string;
  image: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  isNew?: boolean;
}

export const ProductCard = ({
  name,
  brand,
  image,
  price,
  originalPrice,
  discount,
  rating,
  reviews,
  isNew,
}: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="product-card group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <img
          src={image}
          alt={name}
          className="product-image w-full h-full object-cover"
        />

        {/* Badges */}
        {discount && <span className="sale-badge">{discount}% OFF</span>}
        {isNew && !discount && (
          <span className="absolute top-3 left-3 px-2 py-1 text-xs font-semibold rounded bg-foreground text-background">
            NEW
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className={`wishlist-btn ${isWishlisted ? "bg-primary text-primary-foreground" : ""}`}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {/* Quick Add Button */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-foreground/80 to-transparent transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button className="w-full py-2.5 bg-background text-foreground font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors">
            <ShoppingBag size={18} />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
          {brand}
        </p>
        <h3 className="font-semibold text-sm md:text-base mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-sale/10 rounded">
            <Star className="w-3 h-3 fill-star text-star" />
            <span className="text-xs font-semibold text-sale">{rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">({reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-lg">₹{price}</span>
          {originalPrice && (
            <>
              <span className="price-old">₹{originalPrice}</span>
              <span className="price-discount">({discount}% OFF)</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
