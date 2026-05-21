import { useState } from "react";
import { ShoppingCart, Menu, Star, Search, Heart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Yellow Plain T-Shirt",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop",
    color: "Yellow",
    stock: 25,
  },
  {
    id: 2,
    name: "Red Plain T-Shirt",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop",
    color: "Red",
    stock: 15,
  },
  {
    id: 3,
    name: "White Plain T-Shirt",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=1200&auto=format&fit=crop",
    color: "White",
    stock: 10,
  },
];

export default function EcommerceStore() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Navbar */}
      <nav className="bg-black text-white sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 text-black font-bold text-2xl w-12 h-12 rounded-full flex items-center justify-center">
              P
            </div>
            <div>
              <h1 className="text-2xl font-bold">PlainVibe</h1>
              <p className="text-xs text-gray-300">Premium T-Shirts</p>
            </div>
          </div>

          <div className="hidden md:flex items-center bg-white rounded-2xl px-4 py-2 w-96">
            <Search className="text-gray-500 mr-2" size={18} />
            <input
              type="text"
              placeholder="Search T-Shirts"
              className="outline-none w-full text-black"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative">
              <ShoppingCart />
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
                {cart.length}
              </span>
            </button>
            <Menu className="md:hidden" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-r from-yellow-300 via-red-300 to-white py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-6xl font-bold mb-6 leading-tight">
              Wear Your <span className="text-black">Style</span>
            </h2>
            <p className="text-xl mb-8 leading-8">
              Premium quality plain t-shirts with custom printing services.
              Perfect for casual wear, gyms, sports teams and businesses.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button className="bg-black text-white px-8 py-4 rounded-2xl text-lg hover:scale-105 transition-all shadow-xl">
                Shop Now
              </button>

              <button className="bg-white text-black px-8 py-4 rounded-2xl text-lg shadow-xl hover:scale-105 transition-all">
                Custom Printing
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop"
              alt="Tshirt"
              className="rounded-3xl shadow-2xl w-full max-w-md"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 p-8 rounded-3xl shadow-lg text-center">
            <h3 className="text-2xl font-bold mb-3">Premium Quality</h3>
            <p>Soft cotton fabric with long-lasting colors.</p>
          </div>

          <div className="bg-gray-100 p-8 rounded-3xl shadow-lg text-center">
            <h3 className="text-2xl font-bold mb-3">Custom Printing</h3>
            <p>Personalized designs for teams and businesses.</p>
          </div>

          <div className="bg-gray-100 p-8 rounded-3xl shadow-lg text-center">
            <h3 className="text-2xl font-bold mb-3">Fast Delivery</h3>
            <p>Quick order processing and shipping service.</p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
            <h2 className="text-5xl font-bold">Our Collection</h2>
            <div className="bg-black text-white px-5 py-3 rounded-2xl">
              Total Products: {products.length}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden shadow-xl hover:scale-[1.02] transition-all"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover"
                  />

                  <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg">
                    <Heart size={18} />
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-1 mb-3 text-yellow-500">
                    <Star fill="currentColor" size={18} />
                    <Star fill="currentColor" size={18} />
                    <Star fill="currentColor" size={18} />
                    <Star fill="currentColor" size={18} />
                    <Star fill="currentColor" size={18} />
                  </div>

                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-2">Color: {product.color}</p>
                  <p className="text-gray-600 mb-4">
                    Stock Available: {product.stock}
                  </p>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-bold">₹{product.price}</p>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800 transition-all"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Printing Service */}
      <section className="bg-black text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-6">
              Custom Printing Service
            </h2>

            <p className="text-xl leading-8 mb-6">
              We provide custom logo printing, sports jersey printing,
              gym t-shirts, birthday t-shirts and business branding.
            </p>

            <button className="bg-yellow-400 text-black px-8 py-4 rounded-2xl text-lg font-bold hover:scale-105 transition-all">
              Get Printing Quote
            </button>
          </div>

          <img
            src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1200&auto=format&fit=crop"
            alt="Printing"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-14">
            Customer Reviews
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-100 p-8 rounded-3xl shadow-lg">
              <p className="text-lg leading-8 mb-4">
                Amazing fabric quality and very comfortable t-shirts.
              </p>
              <h4 className="font-bold text-xl">Rahul</h4>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl shadow-lg">
              <p className="text-lg leading-8 mb-4">
                Printing quality is excellent for our sports team.
              </p>
              <h4 className="font-bold text-xl">Aman</h4>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl shadow-lg">
              <p className="text-lg leading-8 mb-4">
                Affordable pricing and fast delivery service.
              </p>
              <h4 className="font-bold text-xl">Karan</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-6 bg-gray-200">
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-2xl">
          <h2 className="text-5xl font-bold text-center mb-10">
            Contact Us
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <input
              type="text"
              placeholder="Full Name"
              className="border p-4 rounded-2xl"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="border p-4 rounded-2xl"
            />
          </div>

          <textarea
            placeholder="Your Message"
            rows="6"
            className="border p-4 rounded-2xl w-full mb-6"
          ></textarea>

          <button className="w-full bg-black text-white py-4 rounded-2xl text-lg hover:bg-gray-800 transition-all">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">PlainVibe</h3>
            <p className="text-gray-300 leading-7">
              Premium plain t-shirts and custom printing services.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Home</li>
              <li>Products</li>
              <li>Custom Printing</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Plain T-Shirts</li>
              <li>Printed T-Shirts</li>
              <li>Sports Jerseys</li>
              <li>Gym Wear</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Email Support</li>
              <li>WhatsApp Orders</li>
              <li>Bulk Orders</li>
              <li>Shipping Info</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
          © 2026 PlainVibe. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
