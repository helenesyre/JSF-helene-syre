import { CartProduct } from "@/app/_lib/stores";
import { Trash } from "lucide-react";
import Image from "next/image";
import QuantitySelector from "../product/QuantitySelector";

// ProductCartItem component renders a single product item in the cart with its details, quantity controls, and remove button.
export default function ProductCartItem({
  product,
  onRemove,
  onIncrease,
  onDecrease,
}: {
  product: CartProduct;
  onRemove: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
}) {
  return (
    <div className="flex flex-row items-center gap-4 p-4 bg-stone-50 shadow-md rounded-lg">
      {/* Product image */}
      <a href={`/product/${product.id}`} className="w-20 h-20 relative">
        <div className="w-20 h-20 relative">
          <Image
            src={product.image.url}
            alt={product.image.alt ?? product.title}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
      </a>
      {/* Product details */}
      <div className="flex flex-row flex-wrap justify-between gap-2 w-full">
        <div className="">
          <h3>{product.title}</h3>
          {product.discountedPrice !== null &&
          product.discountedPrice < product.price ? (
            <p className="flex items-center gap-2">
              <span className="text-red-900 font-bold">
                {product.discountedPrice.toFixed(2)}kr
              </span>
              <span className="line-through text-stone-400 font-bold">
                {product.price.toFixed(2)}kr
              </span>{" "}
            </p>
          ) : (
            <p className="font-bold">{product.price.toFixed(2)}kr</p>
          )}
        </div>
        {/* Product quantity controls */}
        <QuantitySelector
          quantity={product.quantity}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          minQuantity={0}
        />
      </div>
      {/* Remove product button */}
      <button onClick={onRemove}>
        <Trash
          size={20}
          strokeWidth={1.5}
          className="text-red-700 cursor-pointer"
        />
      </button>
    </div>
  );
}
