"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import {
  addOrder,
  clearCart,
  getCart,
  getProfile,
} from "@/lib/local-store";
import {
  createOrderId,
  formatCurrency,
  buildWhatsAppMessage,
  isDuplicateTransactionId,
  storefront,
} from "@/lib/mock-store";
import { useAuth } from "@/hooks/useAuth";

export default function CheckoutPage() {
  const router = useRouter();
  const { isLoggedIn, user } = useAuth();
  const [cartItems, setCartItems] = useState(() => getCart());
  const [paymentMethod, setPaymentMethod] = useState("bKash");
  const [transactionId, setTransactionId] = useState("");
  const [formData, setFormData] = useState(() => {
    const profile = getProfile();
    return {
      fullName: user?.name || profile.name,
      phone: user?.phone || profile.phone,
      address: user?.address || profile.address,
      notes: "",
    };
  });

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems],
  );
  const delivery = cartItems.length > 0 ? 250 : 0;
  const total = subtotal + delivery;
  const isDuplicate = isDuplicateTransactionId(transactionId);

  if (!isLoggedIn) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center md:px-8">
        <h1 className="heading-playfair text-4xl font-bold text-[var(--text-on-light)]">
          Sign in to continue
        </h1>
        <p className="mt-4 max-w-md text-[var(--text-on-light-muted)]">
          Checkout is reserved for registered users so we can create an order
          record and keep the timeline visible in your dashboard.
        </p>
        <Link
          href="/login"
          className="mt-8 rounded-full bg-[var(--accent-primary)] px-6 py-3 font-semibold text-black"
        >
          Go to login
        </Link>
      </div>
    );
  }

  const whatsappMessage = buildWhatsAppMessage({
    items: cartItems.map((item) => ({ title: item.title, quantity: item.quantity })),
    amount: total,
    paymentMethod: "WhatsApp",
  });

  const placeOrder = () => {
    if (paymentMethod === "bKash" && isDuplicate) {
      return;
    }

    const order = {
      id: createOrderId(),
      userId: user?.id || "user-local",
      createdAt: new Date().toISOString(),
      paymentMethod: paymentMethod === "bKash" ? "bKash" : "WhatsApp",
      transactionId: paymentMethod === "bKash" ? transactionId.trim() : null,
      amount: total,
      status: "Pending",
      items: cartItems.map((item) => ({
        productId: item.productId,
        title: item.title,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        price: item.unitPrice,
      })),
      customer: {
        name: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        notes: formData.notes,
      },
    };

    addOrder(order);
    clearCart();
    router.push(`/order-success?orderId=${order.id}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-20 md:px-8">
      <h1 className="heading-playfair text-4xl font-bold text-[var(--text-on-light)] md:text-6xl">
        Checkout
      </h1>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-6">
          <div className="glass rounded-[2rem] border border-white/10 p-8 shadow-[0_28px_90px_rgba(31,24,20,0.12)]">
            <h2 className="heading-playfair text-2xl font-semibold text-[var(--text-on-light)]">
              Delivery details
            </h2>
            <div className="mt-5 grid gap-4">
              <Input
                label="Full Name"
                value={formData.fullName}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, fullName: event.target.value }))
                }
                classNames={{ inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10" }}
              />
              <Input
                label="Phone Number"
                value={formData.phone}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, phone: event.target.value }))
                }
                classNames={{ inputWrapper: "bg-[var(--bg-tertiary)] border border-white/10" }}
              />
              <textarea
                rows="4"
                value={formData.address}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, address: event.target.value }))
                }
                placeholder="Delivery Address"
                className="w-full rounded-2xl border border-white/10 bg-[var(--bg-tertiary)] px-4 py-3 text-[var(--text-on-light)] outline-none placeholder:text-[var(--text-on-light-muted)]"
              />
              <textarea
                rows="4"
                value={formData.notes}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, notes: event.target.value }))
                }
                placeholder="Order Notes"
                className="w-full rounded-2xl border border-white/10 bg-[var(--bg-tertiary)] px-4 py-3 text-[var(--text-on-light)] outline-none placeholder:text-[var(--text-on-light-muted)]"
              />
            </div>
          </div>

          <div className="glass rounded-[1.75rem] border border-white/10 p-6">
            <h2 className="heading-playfair text-2xl font-semibold text-[var(--text-on-light)]">
              Payment section
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                className={paymentMethod === "bKash" ? "bg-[var(--accent-primary)] text-black" : "border border-white/10 text-[var(--text-on-light)]"}
                variant={paymentMethod === "bKash" ? "solid" : "bordered"}
                onClick={() => setPaymentMethod("bKash")}
              >
                Pay with bKash
              </Button>
              <Button
                className={paymentMethod === "WhatsApp" ? "bg-[var(--accent-primary)] text-black" : "border border-white/10 text-[var(--text-on-light)]"}
                variant={paymentMethod === "WhatsApp" ? "solid" : "bordered"}
                onClick={() => setPaymentMethod("WhatsApp")}
              >
                Order via WhatsApp
              </Button>
            </div>

            {paymentMethod === "bKash" ? (
              <div className="mt-6 rounded-[1.75rem] border border-white/10 bg-black/20 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
                <p className="text-[var(--text-on-light-muted)]">
                  Send the total to merchant number{" "}
                  <span className="font-semibold text-[var(--accent-primary)]">
                    {storefront.brand.bkashNumber}
                  </span>{" "}
                  and enter the transaction ID below.
                </p>
                <Input
                  label="bKash Transaction ID"
                  value={transactionId}
                  onChange={(event) => setTransactionId(event.target.value)}
                  classNames={{
                    inputWrapper: "mt-4 bg-[var(--bg-tertiary)] border border-white/10",
                    input: "text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]",
                  }}
                />
                {isDuplicate ? (
                  <p className="mt-3 text-sm font-medium text-red-600">
                    This transaction ID has already been used for another order.
                  </p>
                ) : null}
              </div>
            ) : (
              <div className="mt-6 rounded-[1.75rem] border border-white/10 bg-black/20 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
                <p className="text-[var(--text-on-light-muted)]">
                  Open WhatsApp with a prefilled order summary and confirm the
                  order directly with the shop.
                </p>
                <a
                  href={`${storefront.brand.whatsapp}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex rounded-full bg-green-500 px-5 py-3 font-semibold text-[var(--text-on-light)]"
                >
                  Open WhatsApp
                </a>
              </div>
            )}

            <Button
              size="lg"
              className="mt-6 w-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-gold)] font-semibold text-black shadow-[0_18px_45px_rgba(183,146,87,0.22)] hover:shadow-[0_18px_55px_rgba(183,146,87,0.3)]"
              onClick={placeOrder}
              isDisabled={paymentMethod === "bKash" && isDuplicate}
            >
              Place Order
            </Button>
          </div>
        </section>

        <aside className="glass h-fit rounded-[1.75rem] border border-white/10 p-6">
          <h2 className="heading-playfair text-2xl font-semibold text-[var(--text-on-light)]">
            Order Summary
          </h2>
          <div className="mt-6 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/15 p-4"
              >
                <div>
                  <p className="font-medium text-[var(--text-on-light)]">{item.title}</p>
                  <p className="text-sm text-[var(--text-on-light-muted)]">
                    {item.size} | {item.color} | Qty {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-[var(--accent-primary)]">
                  {formatCurrency(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-[var(--text-on-light-muted)]">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Delivery</span>
              <span>{formatCurrency(delivery)}</span>
            </div>
            <div className="flex items-center justify-between text-xl font-semibold text-[var(--text-on-light)]">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
