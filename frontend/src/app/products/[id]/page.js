"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { FiHeart, FiStar, FiShoppingCart, FiShield } from "react-icons/fi";
import {
  addToCart,
  getProfile,
  getSession,
  toggleFavorite,
} from "@/lib/local-store";
import {
  buildWhatsAppMessage,
  formatCurrency,
  getProductById,
  getProductReviews,
  placeholderImage,
  storefront,
} from "@/lib/mock-store";
import { useAuth } from "@/hooks/useAuth";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isLoggedIn } = useAuth();
  const product = getProductById(params.id);
  const [reviews, setReviews] = useState(() => getProductReviews(params.id));
  const [selectedSize, setSelectedSize] = useState(() => product?.sizes?.[0] || "");
  const [selectedColor, setSelectedColor] = useState(() => product?.colors?.[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-4 py-20 text-[var(--text-on-light-muted)] md:px-8">
        Product not found.
      </div>
    );
  }

  const price =
    product.discountPrice && product.discountPrice < product.price
      ? product.discountPrice
      : product.price;

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      router.push(`/login?next=/products/${product.id}`);
      return;
    }

    addToCart({
      productId: product.id,
      title: product.title,
      image: product.images?.[0] || placeholderImage,
      size: selectedSize,
      color: selectedColor,
      quantity,
      unitPrice: price,
    });

    router.push("/cart");
  };

  const handleWhatsApp = () => {
    const orderSummary = {
      items: [{ title: product.title, quantity }],
      amount: price * quantity,
      paymentMethod: "WhatsApp",
    };
    window.open(`${storefront.brand.whatsapp}?text=${buildWhatsAppMessage(orderSummary)}`, "_blank");
  };

  const handleFavorite = () => {
    toggleFavorite(product.id);
  };

  const handleReviewSubmit = (event) => {
    event.preventDefault();
    if (!isLoggedIn) {
      router.push(`/login?next=/products/${product.id}`);
      return;
    }

    setReviews([
      {
        id: `review-${Date.now()}`,
        name: getSession()?.user?.name || getProfile().name,
        date: new Date().toISOString().slice(0, 10),
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment,
      },
      ...reviews,
    ]);
    setReviewForm({ rating: 5, comment: "" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-[2rem] border border-white/10">
            <img
              src={product.images?.[activeImage] || product.images?.[0] || placeholderImage}
              alt={product.title}
              className="h-[620px] w-full object-cover"
            />
          </div>
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
            {(product.images || [placeholderImage]).map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(index)}
                className={`h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl border transition-colors ${
                  activeImage === index ? "border-[var(--accent-primary)]" : "border-white/10"
                }`}
              >
                <img src={image} alt={`${product.title} ${index + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[var(--accent-primary)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-black">
              {product.category}
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-[var(--text-on-light-muted)]">
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <h1 className="heading-playfair text-4xl font-bold text-[var(--text-on-light)] md:text-6xl">
            {product.title}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-[var(--text-on-light-muted)]">
            {product.description}
          </p>

          <div className="flex items-end gap-4">
            <span className="heading-playfair text-4xl font-bold text-[var(--accent-primary)]">
              {formatCurrency(price)}
            </span>
            {product.discountPrice && product.discountPrice < product.price ? (
              <span className="pb-1 text-lg text-[var(--text-on-light-muted)] line-through">
                {formatCurrency(product.price)}
              </span>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass rounded-3xl border border-white/10 p-5">
              <h2 className="text-sm uppercase tracking-[0.25em] text-[var(--text-on-light-muted)]">
                Size
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 rounded-full px-4 text-sm font-semibold transition-colors ${
                      selectedSize === size
                        ? "bg-[var(--accent-primary)] text-black"
                        : "border border-white/10 text-[var(--text-on-light-muted)]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="glass rounded-3xl border border-white/10 p-5">
              <h2 className="text-sm uppercase tracking-[0.25em] text-[var(--text-on-light-muted)]">
                Color
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      selectedColor === color
                        ? "bg-white text-black"
                        : "border border-white/10 text-[var(--text-on-light-muted)]"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl border border-white/10 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm uppercase tracking-[0.25em] text-[var(--text-on-light-muted)]">
                  Quantity
                </h2>
                <p className="mt-1 text-[var(--text-on-light-muted)]">Select how many pieces you need.</p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="bordered"
                  className="border-white/15 text-[var(--text-on-light-muted)]"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                >
                  -
                </Button>
                <span className="min-w-10 text-center text-lg font-semibold text-[var(--text-on-light)]">
                  {quantity}
                </span>
                <Button
                  variant="bordered"
                  className="border-white/15 text-[var(--text-on-light-muted)]"
                  onClick={() => setQuantity((current) => current + 1)}
                >
                  +
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              className="flex-1 bg-[var(--accent-primary)] font-semibold text-black"
              startContent={<FiShoppingCart />}
              onClick={handleAddToCart}
              isDisabled={!product.inStock}
            >
              Add to cart
            </Button>
            <Button
              size="lg"
              variant="bordered"
              className="border-white/15 text-[var(--text-on-light-muted)]"
              startContent={<FiHeart />}
              onClick={handleFavorite}
            >
              Save favorite
            </Button>
          </div>

          <div className="glass rounded-3xl border border-white/10 p-5">
            <div className="flex items-center gap-3 text-[var(--text-on-light-muted)]">
              <FiShield className="text-[var(--accent-primary)]" />
              <p>
                Registered users can add items to cart, confirm payment with bKash,
                or order through WhatsApp.
              </p>
            </div>
          </div>

          <div className="glass rounded-3xl border border-white/10 p-6">
            <h2 className="heading-playfair text-2xl font-semibold text-[var(--text-on-light)]">
              Reviews
            </h2>
            <div className="mt-6 space-y-4">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-[var(--text-on-light)]">{review.name}</h3>
                      <p className="text-xs text-[var(--text-on-light-muted)]">{review.date}</p>
                    </div>
                    <div className="flex items-center gap-1 text-[var(--accent-gold)]">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <FiStar
                          key={index}
                          className={index < review.rating ? "fill-current" : "text-[var(--text-on-light-muted)]"}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-on-light-muted)]">
                    {review.comment}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleReviewSubmit}
            className="glass rounded-3xl border border-white/10 p-6"
          >
            <h2 className="heading-playfair text-2xl font-semibold text-[var(--text-on-light)]">
              Leave a Review
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <select
                value={reviewForm.rating}
                onChange={(event) =>
                  setReviewForm((current) => ({ ...current, rating: event.target.value }))
                }
                className="min-h-12 rounded-2xl border border-white/10 bg-[var(--bg-tertiary)] px-4 text-[var(--text-on-light)] outline-none"
              >
                {[5, 4, 3, 2, 1].map((rating) => (
                  <option key={rating} value={rating}>
                    {rating} stars
                  </option>
                ))}
              </select>
              <Input
                value={reviewForm.comment}
                onChange={(event) =>
                  setReviewForm((current) => ({ ...current, comment: event.target.value }))
                }
                placeholder="Write your review"
                classNames={{
                  inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10",
                  input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
                }}
              />
            </div>
            <Button
              type="submit"
              className="mt-4 bg-[var(--accent-primary)] font-semibold text-black"
            >
              Submit review
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
