export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-gray-900">SockStyle</div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-gray-900">Shop</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">Collections</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">About</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">Contact</a>
            </div>
            <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
              Cart (0)
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Step Into Comfort & Style
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Premium socks crafted with care. From athletic to dress socks, discover the perfect pair for every occasion.
              </p>
              <div className="flex gap-4">
                <button className="bg-gray-900 text-white px-8 py-4 rounded-full hover:bg-gray-800 transition text-lg font-medium">
                  Shop Now
                </button>
                <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full hover:bg-gray-50 transition text-lg font-medium">
                  View Collections
                </button>
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80"
                alt="Colorful socks display"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Premium Quality</h3>
              <p className="text-gray-600">Crafted from the finest materials for lasting comfort</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Free Shipping</h3>
              <p className="text-gray-600">On orders over $50, delivered to your door</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">♻️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Eco-Friendly</h3>
              <p className="text-gray-600">Sustainable materials and ethical production</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Featured Collections</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="group cursor-pointer">
              <div className="relative h-80 rounded-xl overflow-hidden mb-4">
                <img
                  src="https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600&q=80"
                  alt="Athletic socks"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Athletic Performance</h3>
              <p className="text-gray-600 mb-2">Moisture-wicking comfort for your active lifestyle</p>
              <p className="text-2xl font-bold text-gray-900">$18.99</p>
            </div>

            {/* Product 2 */}
            <div className="group cursor-pointer">
              <div className="relative h-80 rounded-xl overflow-hidden mb-4">
                <img
                  src="https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=80"
                  alt="Casual socks"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Everyday Essentials</h3>
              <p className="text-gray-600 mb-2">Comfortable basics in a variety of colors</p>
              <p className="text-2xl font-bold text-gray-900">$12.99</p>
            </div>

            {/* Product 3 */}
            <div className="group cursor-pointer">
              <div className="relative h-80 rounded-xl overflow-hidden mb-4">
                <img
                  src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=80"
                  alt="Pattern socks"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Designer Patterns</h3>
              <p className="text-gray-600 mb-2">Express yourself with bold designs</p>
              <p className="text-2xl font-bold text-gray-900">$15.99</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">Join the SockStyle Family</h2>
          <p className="text-xl mb-8 text-gray-300">
            Subscribe to get exclusive offers and be the first to know about new collections
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-gray-900 px-8 py-4 rounded-full hover:bg-gray-100 transition font-medium">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">SockStyle</h3>
              <p className="text-gray-600">Premium socks for every step of your journey.</p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Athletic</a></li>
                <li><a href="#" className="hover:text-gray-900">Casual</a></li>
                <li><a href="#" className="hover:text-gray-900">Dress</a></li>
                <li><a href="#" className="hover:text-gray-900">Novelty</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">About Us</a></li>
                <li><a href="#" className="hover:text-gray-900">Sustainability</a></li>
                <li><a href="#" className="hover:text-gray-900">Careers</a></li>
                <li><a href="#" className="hover:text-gray-900">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Support</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">FAQ</a></li>
                <li><a href="#" className="hover:text-gray-900">Shipping</a></li>
                <li><a href="#" className="hover:text-gray-900">Returns</a></li>
                <li><a href="#" className="hover:text-gray-900">Size Guide</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-gray-600">
            <p>&copy; 2024 SockStyle. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
