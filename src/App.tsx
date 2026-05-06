import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  MapPin, 
  Phone, 
  ChevronRight, 
  UtensilsCrossed, 
  CheckCircle2,
  Instagram,
  Facebook,
  Twitter,
  ShoppingBag,
  Info,
  Calendar
} from 'lucide-react';
import { useState } from 'react';

// Types for our menu
interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  tag?: string;
}

interface Category {
  id: string;
  title: string;
  items: MenuItem[];
}

const MENU_CATEGORIES: Category[] = [
  {
    id: 'fresh',
    title: 'Fresh Cuts',
    items: [
      { id: '1', name: 'Whole Chicken', description: 'Freshly dressed whole chicken, cleaned and ready.', price: '₹220/kg', tag: 'Best Seller' },
      { id: '2', name: 'Chicken Breast (Boneless)', description: 'Lean, tender boneless breast pieces.', price: '₹340/kg' },
      { id: '3', name: 'Chicken Thighs', description: 'Juicy and flavorful thigh portions.', price: '₹280/kg' },
      { id: '4', name: 'Chicken Drumsticks', description: 'Perfect for grilling or frying.', price: '₹300/kg' },
    ]
  },
  {
    id: 'specialty',
    title: 'Specialty Cuts',
    items: [
      { id: '5', name: 'Chicken Keema', description: 'Finely minced fresh chicken.', price: '₹320/kg' },
      { id: '6', name: 'Chicken Wings', description: 'Classic wings, great for snacks.', price: '₹260/kg' },
      { id: '7', name: 'Chicken Lollipop (Cut)', description: 'Ready-to-cook lollipop pieces.', price: '₹310/kg' },
      { id: '8', name: 'Party Pack', description: 'Assorted cuts for large gatherings (5kg+).', price: '₹1050', tag: 'Value' },
    ]
  },
  {
    id: 'marinated',
    title: 'Daily Specials',
    items: [
      { id: '9', name: 'Tandoori Marinated', description: 'Ready to grill with traditional spices.', price: '₹360/kg', tag: 'New' },
      { id: '10', name: 'Lemon Chili Marinated', description: 'Zesty and mildly spicy flavor.', price: '₹360/kg' },
    ]
  }
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0].id);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-slate-900 font-sans selection:bg-red-100 italic-selection:text-red-600">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-red-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-display font-bold">Z</div>
            <span className="font-display font-bold text-xl tracking-tight text-red-600">ZAM ZAM</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-red-600 transition-colors">Home</a>
            <a href="#menu" className="hover:text-red-600 transition-colors">Menu</a>
            <a href="#about" className="hover:text-red-600 transition-colors">About Us</a>
            <a href="#contact" className="hover:text-red-600 transition-colors">Contact</a>
          </div>
          <button className="bg-red-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-red-700 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-200">
            Order Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest mb-6">
              100% Halal & Fresh
            </span>
            <h1 className="font-display text-6xl md:text-8xl leading-[0.9] text-slate-900 mb-8">
              ZAM ZAM <br />
              <span className="text-red-600 italic">CHICKEN</span> SHOP
            </h1>
            <p className="text-lg text-slate-600 max-w-lg mb-10 leading-relaxed">
              We provide the finest quality, farm-fresh chicken processed with the highest hygiene standards. Your trusted local poultry partner since 2010.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#menu" className="bg-red-600 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-red-700 transition-all">
                View Menu <ChevronRight size={20} />
              </a>
              <a href="#contact" className="bg-white border-2 border-slate-200 text-slate-900 px-8 py-4 rounded-xl font-bold hover:border-red-200 hover:bg-red-50 transition-all">
                Find Us
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-red-600/5 rounded-3xl overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 flex items-center justify-center p-8 text-red-600">
                <UtensilsCrossed size={120} strokeWidth={1} className="opacity-20 animate-pulse" />
              </div>
              <img 
                src="https://images.unsplash.com/photo-1587593817642-8b941de11ad6?auto=format&fit=crop&q=80&w=1000" 
                alt="Fresh Poultry"
                className="w-full h-full object-cover mix-blend-multiply opacity-90"
                referrerPolicy="no-referrer"
              />
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-red-50 max-w-[200px]"
            >
              <div className="flex items-center gap-2 text-green-600 font-bold mb-1">
                <CheckCircle2 size={18} />
                <span>Premium Quality</span>
              </div>
              <p className="text-xs text-slate-500 italic">"Ghar jaisa swad, bazaar ki taazgi"</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Info Section */}
      <section className="py-12 border-y border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4 p-6 rounded-2xl hover:bg-red-50 transition-colors group">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Our Location</h3>
                <p className="text-slate-500 text-sm">Shop No. 12, Main Market Road,<br />Near Green Park, Mumbai - 400001</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 rounded-2xl hover:bg-red-50 transition-colors group">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Shop Timings</h3>
                <p className="text-slate-500 text-sm">Mon - Sat: 7:00 AM - 9:00 PM<br />Sunday: 7:00 AM - 2:00 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 rounded-2xl hover:bg-red-50 transition-colors group">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Order Call</h3>
                <p className="text-slate-500 text-sm">+91 98765 43210<br />+91 99887 76655</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-4 bg-[#FDFCFB]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl text-slate-900 mb-4">Current <span className="text-red-600 underline decoration-red-100 underline-offset-8">Menu</span></h2>
            <p className="text-slate-500">Fresh stock arrives every morning at 6:30 AM.</p>
          </div>

          {/* Category Tabs */}
          <div className="flex justify-center flex-wrap gap-4 mb-16">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat.id 
                    ? 'bg-red-600 text-white shadow-xl shadow-red-200 ring-4 ring-red-50' 
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-red-200'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <AnimatePresence mode="wait">
              {MENU_CATEGORIES.find(c => c.id === activeCategory)?.items.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-red-100 transition-all flex justify-between items-start group"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-display text-xl font-bold group-hover:text-red-600 transition-colors">{item.name}</h3>
                      {item.tag && (
                        <span className="bg-red-50 text-red-600 text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-tighter">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-md">{item.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-lg font-bold text-red-600 bg-red-50 px-3 py-1 rounded-lg">
                      {item.price}
                    </div>
                    <button className="mt-4 p-2 bg-slate-50 text-slate-400 rounded-full hover:bg-red-600 hover:text-white transition-all">
                      <ShoppingBag size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* About/Quality Section */}
      <section id="about" className="py-24 px-4 overflow-hidden relative bg-slate-900 text-white">
        <div className="absolute top-0 right-0 p-24 opacity-5 rotate-12">
          <UtensilsCrossed size={400} />
        </div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <h2 className="font-display text-5xl md:text-6xl mb-8 leading-tight">
              Why Choose <br />
              <span className="text-red-500">Zam Zam Chicken?</span>
            </h2>
            <div className="space-y-8">
              {[
                { title: 'Farm to Fork', desc: 'Direct sourcing from local organic farms ensures the freshest produce.', icon: <CheckCircle2 className="text-red-500" /> },
                { title: 'Hygienic Processing', desc: 'Surgical-grade cleanliness in our processing unit.', icon: <Info className="text-red-500" /> },
                { title: 'Experienced Butchers', desc: 'Traditional artisan cuts for the perfect dish every time.', icon: <Calendar className="text-red-500" /> }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-lg lg:text-xl mb-1">{item.title}</h4>
                    <p className="text-slate-400 text-base">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <img src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&q=80&w=500" alt="Fresh Food" className="w-full h-64 object-cover rounded-3xl" referrerPolicy="no-referrer" />
              <div className="bg-red-600 p-8 rounded-3xl text-center">
                <span className="block text-4xl font-display font-black mb-2">14+</span>
                <span className="text-red-100 text-sm uppercase tracking-widest font-bold">Years Experience</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-800 p-8 rounded-3xl text-center border border-slate-700">
                <span className="block text-4xl font-display font-black mb-2">10k+</span>
                <span className="text-slate-400 text-sm uppercase tracking-widest font-bold">Happy Families</span>
              </div>
              <img src="https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=500" alt="Chicken Cuts" className="w-full h-80 object-cover rounded-3xl" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-white pt-20 pb-10 px-4 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-display font-bold">Z</div>
                <span className="font-display font-bold text-2xl tracking-tight text-red-600">ZAM ZAM</span>
              </div>
              <p className="text-slate-500 mb-8 max-w-sm">
                Dedicated to bringing you the highest quality poultry products. Visit our store for an unmatched experience in fresh food.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 border border-slate-200 rounded-lg flex items-center justify-center text-slate-400 hover:border-red-600 hover:text-red-600 transition-all"><Instagram size={20} /></a>
                <a href="#" className="w-10 h-10 border border-slate-200 rounded-lg flex items-center justify-center text-slate-400 hover:border-red-600 hover:text-red-600 transition-all"><Facebook size={20} /></a>
                <a href="#" className="w-10 h-10 border border-slate-200 rounded-lg flex items-center justify-center text-slate-400 hover:border-red-600 hover:text-red-600 transition-all"><Twitter size={20} /></a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-slate-900 uppercase text-xs tracking-widest">Quick Links</h4>
              <ul className="space-y-4 text-sm text-slate-500 font-medium">
                <li><a href="#" className="hover:text-red-600">Fresh Chicken</a></li>
                <li><a href="#" className="hover:text-red-600">Weekly Offers</a></li>
                <li><a href="#" className="hover:text-red-600">Wholesale Orders</a></li>
                <li><a href="#" className="hover:text-red-600">Chicken Recipes</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-slate-900 uppercase text-xs tracking-widest">Support</h4>
              <ul className="space-y-4 text-sm text-slate-500 font-medium">
                <li><a href="#" className="hover:text-red-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-red-600">Terms of Service</a></li>
                <li><a href="#" className="hover:text-red-600">Quality Assurance</a></li>
                <li><a href="#" className="hover:text-red-600">Store Feedback</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 text-center text-slate-400 text-xs">
            <p>© 2024 Zam Zam Chicken Shop. All rights reserved. | <span className="italic">Freshness You Can Trust</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}

