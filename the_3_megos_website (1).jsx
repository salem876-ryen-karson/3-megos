export default function The3MegosWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-cyan-500/20">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-black to-blue-900/20" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-6xl font-black leading-tight mb-6">
              THE 3 <span className="text-cyan-400">MEGOS</span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-xl">
              Custom 3D printing for gamers, creators, businesses, and collectors.
              High-quality prints built layer by layer.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-cyan-400 hover:bg-cyan-300 text-black px-8 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-cyan-500/30 transition-all">
                Shop Now
              </button>

              <button className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black px-8 py-4 rounded-2xl font-bold text-lg transition-all">
                Custom Order
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1612883132958-9cbdc58b3c68?q=80&w=1200&auto=format&fit=crop"
              alt="3D printer"
              className="rounded-3xl shadow-2xl border border-cyan-500/30"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Fast Printing",
              desc: "Quick turnaround times for custom and viral products.",
            },
            {
              title: "Custom Designs",
              desc: "Unique prints made for your setup, brand, or idea.",
            },
            {
              title: "Premium Quality",
              desc: "Clean, durable prints with professional finishing.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-gray-900 border border-cyan-500/20 rounded-3xl p-8 hover:border-cyan-400 transition-all"
            >
              <h3 className="text-2xl font-bold mb-4 text-cyan-400">
                {item.title}
              </h3>
              <p className="text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="bg-gray-950 py-20 border-y border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-black mb-4">Best Sellers</h2>
            <p className="text-gray-400 text-lg">
              Popular products customers love.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Controller Stand",
                price: "$35",
                img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=1200&auto=format&fit=crop",
              },
              {
                name: "Custom Keychains",
                price: "$12",
                img: "https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1200&auto=format&fit=crop",
              },
              {
                name: "Desk Organizer",
                price: "$28",
                img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
              },
            ].map((product, i) => (
              <div
                key={i}
                className="bg-black rounded-3xl overflow-hidden border border-cyan-500/20 hover:border-cyan-400 transition-all"
              >
                <img
                  src={product.img}
                  alt={product.name}
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <p className="text-cyan-400 font-bold text-xl mb-4">
                    {product.price}
                  </p>

                  <button className="w-full bg-cyan-400 hover:bg-cyan-300 text-black py-3 rounded-2xl font-bold transition-all">
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TikTok Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-3xl p-10 text-center">
          <h2 className="text-5xl font-black mb-4">Follow Our TikTok</h2>

          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Watch satisfying 3D prints, custom builds, viral products, and behind-the-scenes content.
          </p>

          <button className="bg-cyan-400 hover:bg-cyan-300 text-black px-8 py-4 rounded-2xl font-bold text-lg transition-all">
            @The3Megos
          </button>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gray-950 border-t border-cyan-500/20 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-black mb-6">Get A Custom Print</h2>

          <p className="text-gray-300 text-lg mb-10">
            Need something custom? Contact The 3 Megos for personalized prints and business orders.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-black rounded-2xl p-6 border border-cyan-500/20">
              <h3 className="font-bold text-cyan-400 mb-2">Instagram</h3>
              <p>@The3Megos</p>
            </div>

            <div className="bg-black rounded-2xl p-6 border border-cyan-500/20">
              <h3 className="font-bold text-cyan-400 mb-2">TikTok</h3>
              <p>@The3Megos</p>
            </div>

            <div className="bg-black rounded-2xl p-6 border border-cyan-500/20">
              <h3 className="font-bold text-cyan-400 mb-2">Email</h3>
              <p>the3megos@email.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 border-t border-cyan-500/10">
        © 2026 The 3 Megos — Built Layer by Layer.
      </footer>
    </div>
  );
}
