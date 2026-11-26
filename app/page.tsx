
"use client";

import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Iced Coffee",
    category: "Iced Coffee",
    description: "Smooth and refreshing coffee.",
    price: 120,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Hot Coffee",
    description: "Espresso with creamy milk foam.",
    price: 140,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600",
  },
  {
    id: 3,
    name: "Caramel Latte",
    category: "Specialty",
    description: "Espresso, milk, and sweet caramel.",
    price: 150,
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600",
  },
  {
    id: 4,
    name: "Americano",
    category: "Hot Coffee",
    description: "Classic and bold espresso coffee.",
    price: 110,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600",
  },
  {
    id: 5,
    name: "Mocha",
    category: "Specialty",
    description: "Rich chocolate and espresso blend.",
    price: 160,
    image: "https://images.unsplash.com/photo-1533651441215-d01c13c8c4ad?auto=format&fit=crop&w=600",
  },
  {
    id: 6,
    name: "Vanilla Latte",
    description: "Creamy latte with vanilla flavor.",
    category: "Specialty",
    price: 155,
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600",
  },
];

type CartItem = {
  id: number;
  quantity: number;
};

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [messageSent, setMessageSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const categories = [
  "All",
  "Hot Coffee",
  "Iced Coffee",
  "Specialty",
];
const filteredProducts = products.filter((product) => {
  const matchesCategory =
    activeCategory === "All" ||
    product.category === activeCategory;

  const matchesSearch = product.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  return matchesCategory && matchesSearch;
});
  const addToCart = (id: number) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === id);

      if (existing) {
        return current.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { id, quantity: 1 }];
    });
  };

  const changeQuantity = (id: number, amount: number) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const cartItems = cart.map((item) => ({
    ...products.find((product) => product.id === item.id)!,
    quantity: item.quantity,
  }));

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#F7F3EB] text-[#3B2921]">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 flex items-center justify-between bg-[#F7F3EB]/95 px-6 py-5 shadow-sm backdrop-blur md:px-16">

        <a href="#" className="text-2xl font-bold tracking-widest">
          BREW HAVEN.
        </a>
        <button
  onClick={() => setMenuOpen(!menuOpen)}
  className="text-2xl md:hidden"
>
  {menuOpen ? "✕" : "☰"}
</button>
<div className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-6 bg-[#F7F3EB] px-6 py-6 shadow-md md:static md:flex md:w-auto md:flex-row md:bg-transparent md:p-0 md:shadow-none`}>
<a
  href="#"
  onClick={() => setMenuOpen(false)}
  className="hover:text-[#A47755]"
>
  Home
</a>
<a
  href="#menu"
  onClick={() => setMenuOpen(false)}
  className="hover:text-[#A47755]"
>
  Menu
</a>
<a
  href="#about"
  onClick={() => setMenuOpen(false)}
  className="hover:text-[#A47755]"
>
  About
</a>
<a
  href="#contact"
  onClick={() => setMenuOpen(false)}
  className="hover:text-[#A47755]"
>
  Contact
</a>
        </div>

        <button
          onClick={() => setCartOpen(true)}
          className="rounded-full bg-[#3B2921] px-5 py-3 text-sm text-white hover:bg-[#8B6245]"
        >
          Cart ({totalItems})
        </button>
      </nav>

      {/* HERO */}
      <section className="grid min-h-[75vh] items-center gap-10 px-8 py-12 md:grid-cols-2 md:px-16">

        <div>
          <p className="mb-5 text-sm font-semibold tracking-[0.3em] text-[#A47755]">
            YOUR DAILY DOSE OF COMFORT
          </p>

          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
            A Perfect Cup,
            <br />
            A Better Day.
          </h1>

          <p className="mb-8 max-w-md leading-7 text-[#806C5B]">
            Discover the perfect blend of quality coffee,
            cozy moments, and unforgettable flavors.
            Welcome to Brew Haven.
          </p>

          <a
            href="#menu"
            className="inline-block rounded-full bg-[#3B2921] px-8 py-4 text-white hover:bg-[#8B6245]"
          >
            Explore Our Menu →
          </a>
        </div>

        <div className="h-[450px] overflow-hidden rounded-3xl shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000"
            alt="Coffee shop"
            className="h-full w-full object-cover transition duration-700 hover:scale-105"
          />
        </div>
      </section>

     
{/* MENU */}
<section id="menu" className="px-8 py-20 md:px-16">

  <div className="mb-12 text-center">
    <p className="mb-3 text-sm tracking-[0.3em] text-[#A47755]">
      FRESHLY BREWED FOR YOU
    </p>
    <h2 className="text-4xl font-bold">Our Coffee Menu</h2>
    <p className="mt-3 text-[#806C5B]">
      Find your favorite coffee at Brew Haven.
    </p>
  </div>

  {/* SEARCH */}
  <div className="mb-6 flex justify-center">
    <input
      type="text"
      placeholder="Search your favorite coffee..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full max-w-md rounded-full border border-[#D9C3A5] bg-white px-5 py-3 text-[#3B2921] outline-none focus:ring-2 focus:ring-[#8B5E3C]"
    />
  </div>

  {/* CATEGORY FILTERS */}
  <div className="mb-10 flex flex-wrap items-center justify-center gap-4">
    {categories.map((category) => (
      <button
        key={category}
        onClick={() => setActiveCategory(category)}
        className={`min-w-[120px] rounded-full px-5 py-2 font-medium transition ${
          activeCategory === category
            ? "bg-[#3B2921] text-white"
            : "bg-[#F5EDE3] text-[#3B2921] hover:bg-[#D9C3A5]"
        }`}
      >
        {category}
      </button>
    ))}
  </div>

  {/* PRODUCT CARDS */}
  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
    {filteredProducts.map((product) => (
      <div
        key={product.id}
        className="overflow-hidden rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
      >
        <img
          src={product.image}
          alt={product.name}
          className="mb-5 h-56 w-full rounded-xl object-cover"
        />

        <h3 className="text-xl font-bold">
          {product.name}
        </h3>

        <p className="my-2 text-sm text-gray-500">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-lg font-bold">
            ₱{product.price.toFixed(2)}
          </span>

          <button
            onClick={() => addToCart(product.id)}
            className="rounded-full bg-[#3B2921] px-5 py-3 text-sm text-white transition hover:bg-[#8B6245]"
          >
            + Add to Cart
          </button>
        </div>
      </div>
    ))}
  </div>

</section>


     {/* ABOUT */}
<section
  id="about"
  className="bg-[#E9DDCD] px-8 py-20"
>
  <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
    <div>
      <h2 className="mb-5 text-4xl font-bold">
        About Brew Haven
      </h2>

      <p className="max-w-2xl leading-8 text-[#806C5B]">
        Brew Haven is more than just a coffee shop.
        It's a place where great coffee meets comfort,
        connection, and meaningful moments.
      </p>
    </div>

    <div className="overflow-hidden rounded-3xl shadow-xl">
      <img
        src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800"
        alt="Cozy Brew Haven coffee shop"
        className="h-[350px] w-full object-cover transition duration-700 hover:scale-105"
      />
    </div>
  </div>
</section>

      {/* CONTACT */}
      <footer
        id="contact"
        className="bg-[#3B2921] px-8 py-12 text-center text-white"
      >
     <form
  onSubmit={(e) => {
    e.preventDefault();
    setMessageSent(true);
  }}
  className="mx-auto mt-8 max-w-lg space-y-4"
>
  <input
    type="text"
    placeholder="Your Name"
    className="w-full rounded-lg p-3 text-[#3B2921]"
  />

  <input
    type="email"
    placeholder="Your Email"
    className="w-full rounded-lg p-3 text-[#3B2921]"
  />

  <textarea
  placeholder="Your Message"
  rows={4}
  onInput={(e) => {
    e.currentTarget.style.height = "auto";
    e.currentTarget.style.height =
      e.currentTarget.scrollHeight + "px";
  }}
  className="w-full min-h-[100px] resize-none overflow-hidden rounded-lg border border-[#D9C3A5] bg-white p-3 text-[#3B2921] placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-[#D9C3A5]"
/>
  <button
    type="submit"
    className="rounded-full bg-[#D9C3A5] px-8 py-3 font-semibold text-[#3B2921] hover:bg-white"
  >
    Send Message
  </button>
</form>
{messageSent && (
  <p className="mt-4 text-sm text-green-300">
    Thank you! Your message has been sent.
  </p>
)}
        <h2 className="mb-3 text-2xl font-bold tracking-widest">
          BREW HAVEN.
        </h2>

        <p className="text-sm text-[#D9C3A5]">
          Coffee • Comfort • Connection
        </p>

        <p className="mt-6 text-sm">
          Contact: hello@brewhaven.com
        </p>

        <p className="mt-2 text-xs text-[#D9C3A5]">
          © 2026 Brew Haven. All rights reserved.
        </p>
      </footer>

      {/* CART OVERLAY */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">

          <button
            aria-label="Close cart overlay"
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-black/50"
          />

          {/* CART SIDEBAR */}
         <aside className="relative flex h-full w-[75vw] max-w-md flex-col bg-[#F7F3EB] shadow-2xl">

            <div className="flex items-center justify-between border-b border-[#D9C3A5] p-6">
              <h2 className="text-2xl font-bold">
                Your Cart ({totalItems})
              </h2>

              <button
                onClick={() => setCartOpen(false)}
                className="text-2xl hover:text-[#A47755]"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">

              {cartItems.length === 0 ? (
                <div className="py-20 text-center">
                  <p className="mb-3 text-5xl">☕</p>
                  <h3 className="text-xl font-bold">
                    Your cart is empty
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Add your favorite coffee to get started!
                  </p>

                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-6 rounded-full bg-[#3B2921] px-6 py-3 text-white"
                  >
                    Explore Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 border-b border-[#D9C3A5] pb-5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-24 rounded-xl object-cover"
                      />

                      <div className="flex-1">
                        <h3 className="font-bold">{item.name}</h3>

                        <p className="mt-1 text-sm text-[#8B6245]">
                          ₱{item.price.toFixed(2)}
                        </p>

                        <div className="mt-3 flex items-center gap-3">
                          <button
                            onClick={() => changeQuantity(item.id, -1)}
                            className="h-8 w-8 rounded-full bg-[#E9DDCD]"
                          >
                            −
                          </button>

                          <span className="font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => changeQuantity(item.id, 1)}
                            className="h-8 w-8 rounded-full bg-[#E9DDCD]"
                          >
                            +
                          </button>

                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-auto text-xs text-red-600 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* CART TOTAL */}
            <div className="border-t border-[#D9C3A5] p-6">

              <div className="mb-4 flex justify-between text-lg font-bold">
                <span>Subtotal</span>
                <span>₱{subtotal.toFixed(2)}</span>
              </div>

              <p className="mb-4 text-xs text-gray-500">
                Frontend demo only. No actual payment or order processing.
              </p>

              <button
                disabled={cartItems.length === 0}
                onClick={() => alert("Thank you for trying Brew Haven! This is a frontend demo.")}
                className="w-full rounded-full bg-[#3B2921] py-4 font-semibold text-white transition hover:bg-[#8B6245] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Proceed to Checkout
              </button>

            </div>
          </aside>
        </div>
      )}

    </main>
  );
}
