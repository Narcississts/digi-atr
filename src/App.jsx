import { useEffect, useState } from "react";

function App() {
  const [cart, setCart] = useState([]);
  const [openCart, setOpenCart] = useState(false);
  const [page, setPage] = useState("shop");
  const [search, setSearch] = useState("");
  const [fly, setFly] = useState(null);

  const products = [
    { id: 1, name: "Dior Sauvage", price: 4200000, img: "/images/dior.jpg" },
    { id: 2, name: "Creed Aventus", price: 12500000, img: "/images/aventus.jpg" },
    { id: 3, name: "Bleu de Chanel", price: 5100000, img: "/images/chanel.jpg" },
  ];

  // 💾 load cart
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  // 💾 save cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setFly({
      id: product.id,
      name: product.name,
      x: rect.left,
      y: rect.top,
    });

    setTimeout(() => {
      setCart((prev) => [...prev, product]);
      setFly(null);
    }, 600);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((s, i) => s + i.price, 0);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // 💳 checkout page
  if (page === "checkout") {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">

        <div className="bg-zinc-900 p-8 rounded-2xl w-96 text-center">

          <h1 className="text-2xl font-bold mb-4">درگاه پرداخت 💳</h1>

          <p className="text-zinc-400 mb-2">جمع کل:</p>

          <h2 className="text-amber-400 text-2xl mb-6">
            {total.toLocaleString()} تومان
          </h2>

          <button className="bg-green-500 text-black px-4 py-2 rounded-lg w-full mb-3">
            پرداخت موفق 😎
          </button>

          <button
            onClick={() => setPage("shop")}
            className="text-zinc-400 underline"
          >
            برگشت
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white flex flex-col relative overflow-hidden bg-gradient-to-br from-black via-zinc-950 to-neutral-900">

      {/* 🌌 BACKGROUND GLOW */}
      <div className="fixed w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full top-[-100px] left-[-100px]" />
      <div className="fixed w-[400px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      {/* ✈️ FLY ANIMATION */}
      {fly && (
        <div
          className="fixed bg-amber-500 text-black px-3 py-1 rounded-lg font-bold z-50"
          style={{
            left: fly.x,
            top: fly.y,
            transform: "translate(-50%, -50%)",
            animation: "flyToCart 600ms ease-in-out forwards",
          }}
        >
          {fly.name}
        </div>
      )}

      {/* NAV */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-zinc-800 backdrop-blur-md bg-black/30">

        <h1 className="text-3xl font-bold text-amber-400">
          𝑫𝒊𝒈𝒊 𝑨𝒕𝒓
        </h1>

        <div className="flex gap-3 items-center">

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو..."
            className="bg-zinc-900 px-3 py-2 rounded-lg outline-none"
          />

          <button
            onClick={() => setOpenCart(!openCart)}
            className="bg-zinc-900 px-4 py-2 rounded-lg"
          >
            🛒 {cart.length}
          </button>

        </div>
      </nav>

      {/* HERO */}
      <section className="text-center py-16">
        <h2 className="text-5xl font-bold mb-3">
          دنیای عطرهای اورجینال
        </h2>
        <p className="text-zinc-400">
          لوکس‌ترین برندهای دنیا ✨
        </p>
      </section>

      {/* PRODUCTS */}
      <section className="grid md:grid-cols-3 gap-6 px-8 pb-12 flex-1">

        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-2xl hover:scale-[1.03] transition"
          >

            <img src={p.img} className="rounded-xl mb-3" />

            <h3 className="text-xl font-bold">{p.name}</h3>

            <p className="text-amber-400 mt-2">
              {p.price.toLocaleString()} تومان
            </p>

            <button
              onClick={(e) => addToCart(p, e)}
              className="mt-3 bg-amber-500 text-black px-4 py-2 rounded-lg w-full"
            >
              افزودن به سبد خرید
            </button>

          </div>
        ))}

      </section>

      {/* CART PANEL */}
      {openCart && (
        <div className="fixed top-0 right-0 w-96 h-full bg-black/80 backdrop-blur-xl border-l border-zinc-800 p-5 overflow-y-auto z-50">

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold">سبد خرید</h2>
            <button onClick={() => setOpenCart(false)}>❌</button>
          </div>

          {cart.length === 0 ? (
            <p className="text-zinc-500">سبد خالیه 😐</p>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item, index) => (
                  <div
                    key={index}
                    className="bg-zinc-900 p-3 rounded-xl flex justify-between"
                  >
                    <span>{item.name}</span>

                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-red-400"
                    >
                      حذف
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-zinc-800 pt-4">

                <p className="text-lg mb-3">
                  جمع کل:{" "}
                  <span className="text-amber-400">
                    {total.toLocaleString()} تومان
                  </span>
                </p>

                <button
                  onClick={() => setPage("checkout")}
                  className="bg-green-500 text-black px-4 py-2 rounded-lg w-full"
                >
                  رفتن به پرداخت 💳
                </button>

              </div>
            </>
          )}

        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-8 py-10 text-zinc-400 mt-10 backdrop-blur-md bg-black/20">

        <div className="grid md:grid-cols-3 gap-6">

          <div>
            <h3 className="text-white text-lg font-bold mb-2">𝑫𝒊𝒈𝒊 𝑨𝒕𝒓</h3>
            <p>فروشگاه لوکس عطرهای اورجینال</p>
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-2">لینک‌ها</h3>
            <p>خانه</p>
            <p>محصولات</p>
            <p>سبد خرید</p>
          </div>

          <div>
            <h3 className="text-white text-lg font-bold mb-2">ارتباط</h3>
            <p>📞 09122208426</p>
            <p>📧 support@digiatr.com</p>
            <p>Instagram: @digiatr</p>
          </div>

        </div>

        <p className="text-center text-zinc-500 mt-8 text-sm">
          © 2026 Digi Atr
        </p>

      </footer>

      {/* ANIMATION CSS */}
      <style>{`
        @keyframes flyToCart {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(0.2) translate(300px, -300px); opacity: 0; }
        }
      `}</style>

    </div>
  );
}

export default App;