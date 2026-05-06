"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Product, SKU } from "@/types/product";
import ProductImage from "./ProductImage";
import VariantSelector from "./VariantSelector";
import QuantityControl from "./QuantityControl";
import CartIcon from "./CartIcon";

type Toast = { id: number; message: string; type: "success" | "error" };

export default function ProductDetail() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedCapacity, setSelectedCapacity] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [cartTotal, setCartTotal] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  // --- fetch product ---
  useEffect(() => {
    fetch("/api/product")
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load product");
        return r.json();
      })
      .then((data: Product) => {
        setProduct(data);
        setSelectedColor(data.colors[0].value);
        setSelectedCapacity(data.capacities[0].value);
      })
      .catch((e) => setFetchError(e.message))
      .finally(() => setLoading(false));
  }, []);

  // --- fetch cart count on mount ---
  useEffect(() => {
    fetch("/api/cart")
      .then((r) => r.json())
      .then((d) => setCartTotal(d.total))
      .catch(() => {});
  }, []);

  // --- derived SKU ---
  const sku: SKU | undefined = useMemo(
    () => product?.skus.find((s) => s.color === selectedColor && s.capacity === selectedCapacity),
    [product, selectedColor, selectedCapacity]
  );

  // Reset quantity when SKU changes
  useEffect(() => {
    setQuantity(1);
  }, [sku]);

  // --- add to cart ---
  const handleAddToCart = useCallback(async () => {
    if (!sku || !product || sku.stock === 0 || adding) return;

    // analytics event
    console.log("[analytics] add_to_cart", { skuId: sku.id, price: sku.price, quantity });

    setAdding(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skuId: sku.id,
          productId: product.id,
          productName: product.name,
          color: selectedColor,
          capacity: selectedCapacity,
          price: sku.price,
          quantity,
          image: sku.image,
        }),
      });
      if (!res.ok) throw new Error("Cart request failed");
      const data = await res.json();
      setCartTotal(data.cartTotal);
      pushToast(`Added ${quantity} item${quantity > 1 ? "s" : ""} to cart!`, "success");
    } catch {
      pushToast("Something went wrong. Please try again.", "error");
    } finally {
      setAdding(false);
    }
  }, [sku, product, quantity, selectedColor, selectedCapacity, adding]);

  const pushToast = (message: string, type: Toast["type"]) => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  };

  // --- render states ---
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-14 h-14 rounded-full border-4 border-gray-200 border-t-indigo-500 animate-spin" />
      </div>
    );
  }

  if (fetchError || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-2xl font-semibold text-gray-700">Failed to load product</p>
          <p className="text-gray-400">{fetchError}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const outOfStock = !sku || sku.stock === 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <span className="text-xl font-bold text-indigo-600 tracking-tight">aeris.</span>
        <CartIcon count={cartTotal} />
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-12">
        {/* Left: image */}
        <ProductImage src={sku?.image ?? product.skus[0].image} alt={product.name} />

        {/* Right: details */}
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <p className="mt-2 text-2xl font-semibold text-indigo-600">
              {sku ? `$${sku.price.toFixed(2)}` : "—"}
            </p>
          </div>

          {/* Stock badge */}
          <div>
            {outOfStock ? (
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-red-50 text-red-600">
                Out of Stock
              </span>
            ) : (
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-green-50 text-green-600">
                In Stock
              </span>
            )}
          </div>

          {/* Variants */}
          <VariantSelector
            label="Color"
            options={product.colors}
            selected={selectedColor}
            onChange={(v) => setSelectedColor(v)}
          />
          <VariantSelector
            label="Battery Life"
            options={product.capacities}
            selected={selectedCapacity}
            onChange={(v) => setSelectedCapacity(v)}
          />

          {/* Quantity */}
          {!outOfStock && (
            <div>
              <p className="text-sm font-medium text-gray-500 mb-2">Quantity</p>
              <QuantityControl value={quantity} max={sku!.stock} onChange={setQuantity} />
            </div>
          )}

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            disabled={outOfStock || adding}
            className={[
              "w-full py-4 rounded-2xl text-base font-semibold transition-all",
              outOfStock
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : adding
                ? "bg-indigo-400 text-white cursor-wait"
                : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95",
            ].join(" ")}
          >
            {adding ? "Adding…" : outOfStock ? "Out of Stock" : "Add to Cart"}
          </button>

          {/* Description */}
          <div className="border-t border-gray-100 pt-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Product Description
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>
          </div>
        </div>
      </main>

      {/* Toasts */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={[
              "px-5 py-3 rounded-xl shadow-lg text-sm font-medium text-white animate-fade-in",
              t.type === "success" ? "bg-green-500" : "bg-red-500",
            ].join(" ")}
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
