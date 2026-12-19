import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { restaurants } from '../data/restaurants';
import RestaurantCard from '../components/RestaurantCard';

const foodCategories = [
  { icon: '🍔', label: 'Burgers' },
  { icon: '🍕', label: 'Pizza' },
  { icon: '🍣', label: 'Sushi' },
  { icon: '🌮', label: 'Mexican' },
  { icon: '🍝', label: 'Pasta' },
  { icon: '🍛', label: 'Curry' },
];

const popularDishes = [
  {
    name: 'BBQ Bacon Burger',
    restaurant: 'Burger Barn',
    price: 'Rs 1200',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&auto=format&fit=crop',
  },
  {
    name: 'Pepperoni Feast',
    restaurant: 'Pizza Palace',
    price: 'Rs 1400',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&auto=format&fit=crop',
  },
  {
    name: 'Dragon Roll',
    restaurant: 'Sushi Spot',
    price: 'Rs 850',
    image: 'https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=400&auto=format&fit=crop',
  },
  {
    name: 'Mutton Handi',
    restaurant: 'Lahore grill',
    price: 'Rs 2200',
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&auto=format&fit=crop",
  },
  {
    name: 'Margherita Pasta',
    restaurant: 'Italian Bistro',
    price: 'Rs 1100',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&auto=format&fit=crop',
  },
  {
    name: 'Crispy Fried Chicken',
    restaurant: 'Southern Kitchen',
    price: 'Rs 1500',
    image: 'https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=400&auto=format&fit=crop',
  },
  {
    name: 'Loaded Nachos',
    restaurant: 'Tex Mex Grill',
    price: 'Rs 780',
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&auto=format&fit=crop',
  },
  {
    name: 'Chocolate Lava Cake',
    restaurant: 'Sweet Treats',
    price: 'Rs 500',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&auto=format&fit=crop',
  },
];

const HERO_BG =
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=2000&q=80&auto=format&fit=crop';

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const reduceMotion = useReducedMotion();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/restaurants?search=${searchQuery}`);
  };

  // Hero animation helpers (staggered fade-up, disabled for reduced-motion users)
  const rise = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  });

  const heroDish = popularDishes[0];

  return (
    <div>
      {/* ── Hero Section ── */}
      <section
        className="relative isolate overflow-hidden bg-[#1a1a2e] min-h-[580px] md:min-h-[600px] lg:min-h-[640px] flex items-center"
      >
        {/* Background image (slow settle-in zoom) */}
        <motion.img
          src={HERO_BG}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-30 h-full w-full object-cover object-[65%_center] md:object-[70%_42%]"
          initial={reduceMotion ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: 'easeOut' }}
        />

        {/* Overlays: keep the photo visible but text always readable */}
        <div className="absolute inset-0 -z-20 bg-[#1a1a2e]/25 md:bg-[#1a1a2e]/10" />
        <div
          className="absolute inset-0 -z-20 md:hidden"
          style={{
            background:
              'linear-gradient(100deg, rgba(26,26,46,0.9) 0%, rgba(26,26,46,0.65) 45%, rgba(26,26,46,0.35) 80%, rgba(15,52,96,0.25) 100%)',
          }}
        />
        <div
          className="absolute inset-0 -z-20 hidden md:block"
          style={{
            background:
              'linear-gradient(100deg, rgba(26,26,46,0.94) 0%, rgba(26,26,46,0.78) 30%, rgba(26,26,46,0.3) 52%, rgba(22,33,62,0.06) 75%, rgba(15,52,96,0.12) 100%)',
          }}
        />
        <div
          className="absolute inset-0 -z-20"
          style={{
            background:
              'linear-gradient(180deg, rgba(26,26,46,0.55) 0%, rgba(26,26,46,0) 30%, rgba(26,26,46,0) 70%, rgba(26,26,46,0.7) 100%)',
          }}
        />
        {/* Warm glow so the photo's orange tones tie into the brand colour */}
        <div
          className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[34rem] w-[34rem] rounded-full opacity-25"
          style={{ background: 'radial-gradient(circle, #FF4F1A, transparent 65%)' }}
        />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 sm:py-20 md:py-16 lg:grid-cols-[1.35fr_1fr]">
          {/* Left: copy + search */}
          <div>
            <motion.span
              {...rise(0.05)}
              className="mb-6 md:mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF4F1A] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF4F1A]"></span>
              </span>
              Fast delivery available
            </motion.span>

            <motion.h1
              {...rise(0.15)}
              className="mb-8 md:mb-4 text-5xl font-extrabold leading-[1.12] md:leading-[1.05] text-white sm:text-6xl lg:text-7xl"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Crave It.
              <br />
              <span className="bg-gradient-to-r from-[#FF4F1A] to-[#FFB347] bg-clip-text text-transparent">
                Order It.
              </span>
              <br />
              Feast On It.
            </motion.h1>

            <motion.p
              {...rise(0.3)}
              className="mb-11 md:mb-7 max-w-lg text-base leading-relaxed text-gray-300 sm:text-lg"
            >
              Discover the best restaurants near you and get your favourite meals delivered hot and fresh.
            </motion.p>

            {/* Search */}
            <motion.form
              {...rise(0.45)}
              onSubmit={handleSearch}
              role="search"
              className="flex w-full max-w-xl items-center gap-2 rounded-full border border-white/20 bg-white/10 p-1.5 shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-200 focus-within:border-[#FF4F1A]/70 focus-within:ring-2 focus-within:ring-[#FF4F1A]/40"
            >
              <svg
                className="ml-4 hidden h-5 w-5 shrink-0 text-white/60 sm:block"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="text"
                aria-label="Search restaurants or food"
                placeholder="Search restaurants or food..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder-white/50 focus:outline-none sm:px-2"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-[#FF4F1A] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FF4F1A]/30 transition-all duration-200 hover:bg-[#e8430f] hover:shadow-[#FF4F1A]/50 active:scale-95 sm:px-8"
              >
                Search
              </button>
            </motion.form>
          </div>

          {/* Right: floating glass card (desktop only) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block lg:justify-self-end"
          >
            <motion.button
              type="button"
              onClick={() => navigate('/restaurants')}
              animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="group flex w-72 items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-3 text-left shadow-2xl shadow-black/40 backdrop-blur-xl"
              aria-label={`Order ${heroDish.name}`}
            >
              <img
                src={heroDish.image}
                alt={heroDish.name}
                className="h-20 w-20 shrink-0 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="block min-w-0">
                <span className="block text-xs text-[#FFB347]">Most ordered today</span>
                <span className="mt-0.5 block truncate font-bold text-white">{heroDish.name}</span>
                <span className="block truncate text-xs text-gray-300">{heroDish.restaurant}</span>
                <span className="mt-1 block font-bold text-[#FF4F1A]">{heroDish.price}</span>
              </span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ── Food Categories ── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[#FF4F1A] text-sm font-semibold uppercase tracking-widest mb-1">Browse by</p>
            <h2 className="section-title">Food Categories</h2>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {foodCategories.map(({ icon, label }) => (
            <button
              key={label}
              onClick={() => navigate(`/restaurants?category=${label}`)}
              className="flex flex-col items-center gap-2 bg-white hover:bg-[#FF4F1A] group rounded-2xl py-5 px-3 shadow-sm hover:shadow-lg transition-all duration-200"
            >
              <span className="text-3xl">{icon}</span>
              <span className="text-xs font-semibold text-gray-600 group-hover:text-white transition-colors">
                {label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Featured Restaurants ── */}
      <section className="max-w-7xl mx-auto px-4 py-6 pb-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[#FF4F1A] text-sm font-semibold uppercase tracking-widest mb-1">Top Picks</p>
            <h2 className="section-title">Featured Restaurants</h2>
          </div>
          <button
            onClick={() => navigate('/restaurants')}
            className="btn-outline text-sm hidden md:block"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.slice(0, 6).map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <button onClick={() => navigate('/restaurants')} className="btn-outline">
            View All Restaurants
          </button>
        </div>
      </section>

      {/* ── Popular Dishes ── */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <p className="text-[#FF4F1A] text-sm font-semibold uppercase tracking-widest mb-1">Must Try</p>
            <h2 className="section-title">Popular Dishes</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularDishes.map((dish) => (
              <div key={dish.name} className="card group">
                <div className="overflow-hidden h-40">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-[#1a1a2e]">{dish.name}</h4>
                  <p className="text-xs text-gray-400 mt-0.5">{dish.restaurant}</p>
                  <p className="text-[#FF4F1A] font-bold mt-2">{dish.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        className="py-20 text-center"
        style={{
          background: 'linear-gradient(135deg, #FF4F1A, #FFB347)',
        }}
      >
        <h2
          className="text-4xl md:text-5xl font-extrabold text-white mb-4"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Hungry? Let's Fix That.
        </h2>
        <p className="text-white/80 mb-8 text-lg">
          Explore hundreds of restaurants and dishes.
        </p>
        <button
          onClick={() => navigate('/restaurants')}
          className="bg-white text-[#FF4F1A] font-bold px-10 py-3 rounded-full hover:bg-[#1a1a2e] hover:text-white transition-all duration-200 shadow-lg"
        >
          Order Now
        </button>
      </section>
    </div>
  );
}