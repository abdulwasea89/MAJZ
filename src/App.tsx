import { useState, useEffect, useRef, useMemo } from 'react';
import {
  X,
  Menu,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Quote,
  Instagram,
  ChevronRight,
  Sparkles
} from 'lucide-react';

// --- Type Definitions ---
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  img: string;
}

interface CartItem extends Product {
  qty: number;
}

interface GalleryImage {
  id: number;
  url: string;
  title: string;
}

const App = () => {
  // --- State ---
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [view, setView] = useState('home'); // 'home', 'shop', 'gallery'

  // --- Refs ---
  const homeRef = useRef<HTMLElement>(null);
  const matchaRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const productsScrollRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // --- Data ---
  const products: Product[] = [
    { id: 1, name: "Golden Banana V60", category: "Coffee", price: 3.000, img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800" },
    { id: 2, name: "Maple Matcha", category: "Matcha", price: 2.250, img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800" },
    { id: 3, name: "Verde Colombia", category: "Coffee", price: 3.000, img: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800" },
    { id: 4, name: "Ceremonial Whisk", category: "Gear", price: 8.500, img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800" },
    { id: 5, name: "MAJZ Signature Mug", category: "Gear", price: 6.000, img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800" },
    { id: 6, name: "London Cheesecake", category: "Dessert", price: 2.900, img: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=800" }
  ];

  const galleryImages: GalleryImage[] = [
    { id: 101, url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800", title: "The Morning Pour" },
    { id: 102, url: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=800", title: "Uji Ritual" },
    { id: 103, url: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&q=80&w=800", title: "Minimal Textures" },
    { id: 104, url: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800", title: "Focus Corner" },
    { id: 105, url: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=800", title: "Extraction" },
    { id: 106, url: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&q=80&w=800", title: "Sweet Pairing" },
    { id: 107, url: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800", title: "Bean Selection" },
    { id: 108, url: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=800", title: "Outdoor Sips" }
  ];

  const categories = ["All", "Coffee", "Matcha", "Gear", "Dessert"];

  // --- Effects ---
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  // --- Handlers ---
  const addToCart = (product: Product) => {
    const newCart = [...cart];
    const existing = newCart.find(item => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      newCart.push({ ...product, qty: 1 });
    }
    setCart(newCart);
    setCartOpen(true);
  };

  const updateQty = (id: number, delta: number) => {
    const newCart = cart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }).filter(item => item.qty > 0);
    setCart(newCart);
  };

  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.qty), 0), [cart]);

  const scrollToSection = (elementRef: React.RefObject<HTMLElement | null>) => {
    setMobileMenuOpen(false);
    if (view !== 'home') {
      setView('home');
      setTimeout(() => {
        elementRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    } else {
      elementRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollContainer = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      ref.current.scrollBy({ left: direction === 'left' ? -400 : 400, behavior: 'smooth' });
    }
  };

  const isNavDark = isScrolled || view !== 'home';

  return (
    <div className="bg-[#FDFCF8] text-[#111111] selection:bg-[#C2996B] selection:text-white font-sans antialiased">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-700 px-6 md:px-16 py-6 md:py-8 ${isNavDark ? 'bg-white/90 backdrop-blur-xl py-4 shadow-sm border-b border-gray-100' : 'bg-transparent'
        }`}>
        <div className="max-w-[1600px] mx-auto flex justify-between items-center">
          <button
            onClick={() => setView('home')}
            className={`text-xl md:text-2xl font-bold tracking-[0.4em] uppercase transition-colors duration-500 ${isNavDark ? 'text-[#111111]' : 'text-white'}`}
          >
            MAZJ.

          </button>

          <div className={`hidden md:flex items-center gap-10 text-[10px] font-bold tracking-[0.2em] uppercase transition-colors duration-500 ${isNavDark ? 'text-[#111111]' : 'text-white'}`}>
            <button onClick={() => setView('home')} className="hover:text-[#C2996B]">Home</button>
            <button onClick={() => setView('shop')} className="hover:text-[#C2996B]">Shop</button>
            <button onClick={() => setView('gallery')} className="hover:text-[#C2996B]">Gallery</button>
            <button onClick={() => scrollToSection(contactRef)} className="hover:text-[#C2996B]">Visit</button>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <button
              onClick={() => setView('shop')}
              className={`hidden sm:block px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all duration-500 ${isNavDark ? 'border-black text-black hover:bg-black hover:text-white' : 'border-white text-white hover:bg-white hover:text-black'
                }`}
            >
              Shop Online
            </button>
            <button onClick={() => setCartOpen(true)} className={`relative p-2 transition-colors duration-500 ${isNavDark ? 'text-black' : 'text-white'}`}>
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-[#C2996B] text-white text-[9px] flex items-center justify-center rounded-full font-bold">
                  {cart.reduce((a, b) => a + b.qty, 0)}
                </span>
              )}
            </button>
            <button onClick={() => setMobileMenuOpen(true)} className={`md:hidden p-2 transition-colors duration-500 ${isNavDark ? 'text-black' : 'text-white'}`}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[150] bg-black transition-transform duration-700 ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <button onClick={() => setMobileMenuOpen(false)} className="absolute top-10 right-10 text-white"><X size={32} /></button>
        <div className="flex flex-col items-center justify-center h-full gap-12 text-white">
          {['home', 'shop', 'gallery'].map((v) => (
            <button key={v} onClick={() => { setView(v); setMobileMenuOpen(false) }} className="text-5xl font-serif italic capitalize">{v}</button>
          ))}
          <button onClick={() => { scrollToSection(contactRef); setMobileMenuOpen(false) }} className="text-5xl font-serif italic">Visit</button>
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className={`fixed inset-0 z-[200] transition-opacity duration-300 ${cartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-500 transform ${cartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full">
            <div className="p-8 border-b flex justify-between items-center bg-[#FDFCF8]">
              <h3 className="text-2xl font-serif italic">Your Bag</h3>
              <button onClick={() => setCartOpen(false)}><X size={24} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                  <ShoppingBag size={48} className="mb-4" strokeWidth={1} />
                  <p className="text-xs font-bold uppercase tracking-widest">Bag is empty</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-6 items-center">
                    <img src={item.img} className="w-20 h-20 object-cover rounded-2xl" alt="" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-[11px] uppercase tracking-wider">{item.name}</h4>
                        <span className="font-serif italic text-sm">{item.price.toFixed(3)}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex items-center border border-gray-100 rounded-full px-3 py-1 scale-90 origin-left">
                          <button onClick={() => updateQty(item.id, -1)}><Minus size={10} /></button>
                          <span className="mx-3 text-[10px] font-bold">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)}><Plus size={10} /></button>
                        </div>
                        <button onClick={() => updateQty(item.id, -item.qty)} className="text-gray-300 hover:text-red-500"><Trash2 size={14} /></button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-8 border-t bg-[#FDFCF8]">
                <div className="flex justify-between items-end mb-8">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Subtotal</span>
                  <span className="text-3xl font-serif italic">{cartTotal.toFixed(3)} KWD</span>
                </div>
                <button className="w-full bg-[#111111] text-white py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-[#C2996B] transition-all">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <main>
        {view === 'home' && (
          <>
            {/* HERO SECTION - REFINED */}
            <section ref={homeRef} className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
              <img
                src="/bg.jpg"
                className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105 animate-slow-zoom"
                alt="Coffee Background"
              />
              {/* <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#FDFCF8]" /> */}

              <div className="relative z-20 text-center px-6 max-w-5xl">
                <div className="flex justify-center mb-10 overflow-hidden">
                  <span className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full text-[#C2996B] uppercase tracking-[0.4em] text-[10px] font-bold border border-white/10 flex items-center gap-2">
                    <Sparkles size={12} /> Curated Brewing in Kuwait
                  </span>
                </div>
                <h1 className="text-white text-5xl md:text-[8vw] font-serif italic mb-8 leading-[0.9] tracking-tighter">
                  Crafting <span className="text-[#C2996B]">Moments</span> <br />

                </h1>
                <p className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto mb-12 leading-relaxed">
                  A boutique coffee & matcha experience designed for those who appreciate the quiet art of extraction.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-8">
                  <button onClick={() => setView('shop')} className="bg-[#C2996B] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all text-[10px] shadow-2xl flex items-center justify-center gap-3 group">
                    Explore Shop <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button onClick={() => scrollToSection(matchaRef)} className="bg-white/5 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-white/10 transition-all text-[10px] flex items-center justify-center">
                    Discover The Ritual
                  </button>
                </div>
              </div>

              {/* Scroll Indicator
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
                <div className="w-[1px] h-12 bg-white mx-auto"></div>
              </div> */}
            </section>

            {/* MANIFESTO - LONGER CONTENT */}
            <section className="py-40 px-6 bg-[#FDFCF8]">
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                <div className="space-y-12">
                  <span className="text-[#C2996B] font-bold uppercase tracking-[0.4em] text-[11px]">Our Philosophy</span>
                  <h2 className="text-6xl font-serif italic leading-tight tracking-tighter">The alchemy of <br />temperature & time.</h2>
                  <p className="text-lg text-gray-500 font-light leading-relaxed">
                    At MAZJ, we believe that coffee is more than just a morning utility. It's an opportunity for mindfulness. Each bean is sourced with intentionality, roasted to highlight its unique terroir, and prepared using techniques that honor the producer's hard work.
                  </p>
                  <div className="flex gap-12">
                    <div>
                      <p className="text-3xl font-serif italic">100%</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Traceable Beans</p>
                    </div>
                    <div>
                      <p className="text-3xl font-serif italic">88+</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">SCA Score</p>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#C2996B] rounded-full flex items-center justify-center p-8 text-white text-center shadow-xl">
                    <p className="text-[10px] font-bold uppercase tracking-widest leading-relaxed italic font-serif">Roasted with passion</p>
                  </div>
                </div>
              </div>
            </section>

            {/* THE MATCHA LAB */}
            <section ref={matchaRef} className="py-40 bg-[#1A2421]">
              <div className="max-w-[1400px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative group">
                  <img src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="" />
                </div>
                <div className="text-white">
                  <span className="text-[#C2996B] font-bold tracking-[0.4em] uppercase text-[11px] mb-6 block">Uji Prefecture, Japan</span>
                  <h2 className="text-6xl md:text-8xl font-serif italic mb-8 leading-tight tracking-tighter">Green <br />Zenith.</h2>
                  <p className="text-white/50 text-xl font-light leading-relaxed mb-12 max-w-xl">
                    Sourced directly from Kyoto, our Ceremonial Grade Matcha is shade-grown for 30 days before being stone-ground into a fine silk. Experience the umami.
                  </p>
                  <div className="space-y-6 mb-12">
                    {['Stone Ground Daily', 'Zero Additives', 'Sustainable Sourcing'].map(item => (
                      <div key={item} className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-[#C2996B]">
                        <div className="w-2 h-2 rounded-full bg-[#C2996B]" /> {item}
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setView('shop')} className="px-10 py-5 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all text-[10px] font-bold uppercase tracking-widest">
                    Order The Whisk
                  </button>
                </div>
              </div>
            </section>

            {/* ATMOSPHERE GALLERY SECTION */}
            <section ref={galleryRef} className="py-40 bg-[#FDFCF8] overflow-hidden">
              <div className="max-w-[1600px] mx-auto px-8 mb-20 flex justify-between items-end">
                <div>
                  <span className="text-[#C2996B] font-bold tracking-[0.5em] uppercase text-[11px] mb-4 block">Captures</span>
                  <h2 className="text-7xl font-serif italic tracking-tighter text-[#111111]">Atmosphere</h2>
                </div>
                <div className="flex items-center gap-8">
                  <button onClick={() => setView('gallery')} className="hidden sm:flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
                    View Full Gallery <ChevronRight size={14} />
                  </button>
                  <div className="flex gap-4">
                    <button onClick={() => scrollContainer(scrollContainerRef, 'left')} className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all"><ArrowLeft size={18} /></button>
                    <button onClick={() => scrollContainer(scrollContainerRef, 'right')} className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all"><ArrowRight size={18} /></button>
                  </div>
                </div>
              </div>

              <div
                ref={scrollContainerRef}
                className="flex gap-8 overflow-x-auto px-8 md:px-16 snap-x snap-mandatory no-scrollbar scroll-smooth"
                style={{ scrollPaddingLeft: 'clamp(2rem, 5vw, 4rem)' }}
              >
                {galleryImages.map((img) => (
                  <div key={img.id} className="min-w-[320px] md:min-w-[500px] aspect-[4/5] rounded-[3rem] overflow-hidden snap-start relative group shadow-sm bg-gray-100">
                    <img src={img.url} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-12 text-white">
                      <span className="text-[#C2996B] font-bold uppercase tracking-[0.4em] text-[9px] mb-2">MAJZ Moment</span>
                      <h4 className="text-4xl font-serif italic">{img.title}</h4>
                    </div>
                  </div>
                ))}
                <div className="min-w-[100px] shrink-0" />
              </div>
            </section>

            {/* FEATURED OBJECTS */}
            <section className="py-40 bg-white overflow-hidden">
              <div className="max-w-[1600px] mx-auto px-8 mb-20 flex justify-between items-end">
                <div>
                  <span className="text-[#C2996B] font-bold tracking-[0.5em] uppercase text-[11px] mb-4 block">Essentials</span>
                  <h2 className="text-7xl font-serif italic tracking-tighter text-[#111111]">Featured Products</h2>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => scrollContainer(productsScrollRef, 'left')} className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all"><ArrowLeft size={18} /></button>
                  <button onClick={() => scrollContainer(productsScrollRef, 'right')} className="w-14 h-14 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all"><ArrowRight size={18} /></button>
                </div>
              </div>

              <div
                ref={productsScrollRef}
                className="flex gap-8 overflow-x-auto px-8 md:px-16 snap-x snap-mandatory no-scrollbar scroll-smooth"
                style={{ scrollPaddingLeft: 'clamp(2rem, 5vw, 4rem)' }}
              >
                {products.map((product) => (
                  <div key={product.id} className="min-w-[300px] md:min-w-[420px] snap-start group cursor-pointer">
                    <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden mb-8 bg-[#f5f5f5]">
                      <img src={product.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-end justify-center p-10">
                        <button onClick={() => addToCart(product)} className="opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0 transition-all bg-black text-white px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-2xl">
                          Add to Bag
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-start px-4">
                      <div>
                        <h4 className="text-[12px] font-bold uppercase tracking-widest mb-1 text-[#111111]">{product.name}</h4>
                        <p className="text-xs text-gray-400 font-light">{product.category}</p>
                      </div>
                      <span className="text-3xl font-serif italic text-[#111111]">{product.price.toFixed(3)}</span>
                    </div>
                  </div>
                ))}

                <div className="min-w-[300px] md:min-w-[420px] snap-start">
                  <button onClick={() => setView('shop')} className="w-full h-full aspect-[3/4] rounded-[2.5rem] bg-[#111111] flex flex-col items-center justify-center text-white group p-12 text-center transition-all hover:bg-[#C2996B]">
                    <span className="text-white/60 font-bold tracking-[0.4em] uppercase text-[10px] mb-4">View More</span>
                    <h3 className="text-5xl font-serif italic mb-8">Discover Entire Shop</h3>
                    <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:scale-110 transition-all"><ArrowRight size={24} /></div>
                  </button>
                </div>
                <div className="min-w-[100px] shrink-0" />
              </div>
            </section>

            {/* TESTIMONIAL / QUOTE */}
            <section className="py-40 px-6 bg-[#FDFCF8] text-center border-t border-gray-100">
              <div className="max-w-4xl mx-auto">
                <Quote className="mx-auto text-[#C2996B]/30 mb-12" size={48} />
                <h3 className="text-4xl md:text-6xl font-serif italic leading-tight text-[#111111] mb-12">
                  "MAJZ represents the quiet luxury of the middle east. A space where architecture and flavor meet."
                </h3>
                <p className="text-[11px] font-bold uppercase tracking-[0.5em] text-gray-400">— Architectural Digest</p>
              </div>
            </section>
          </>
        )}

        {view === 'shop' && (
          <section className="pt-40 pb-40 px-6 md:px-16 min-h-screen">
            <div className="max-w-[1600px] mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 border-b border-[#111111]/5 pb-16">
                <div>
                  <span className="text-[#C2996B] font-bold tracking-[0.4em] uppercase text-[11px] mb-4 block">E-Boutique</span>
                  <h2 className="text-7xl md:text-9xl font-serif italic tracking-tighter leading-none text-[#111111]">Products.</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {categories.map(cat => (
                    <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-10 py-4 rounded-full text-[10px] font-bold tracking-widest uppercase border transition-all ${activeCategory === cat ? 'bg-[#111111] text-white border-[#111111]' : 'border-black/5 text-gray-400 hover:border-black'}`}>
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
                {products.filter(p => activeCategory === "All" || p.category === activeCategory).map(product => (
                  <div key={product.id} className="group cursor-pointer">
                    <div className="relative aspect-[3/4] rounded-[3rem] overflow-hidden mb-8 bg-[#f5f5f5] shadow-sm">
                      <img src={product.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-center justify-center">
                        <button onClick={() => addToCart(product)} className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all bg-black text-white px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-2xl">
                          Add to Bag
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-start px-4">
                      <div>
                        <h4 className="text-[13px] font-bold uppercase tracking-widest mb-1 text-[#111111]">{product.name}</h4>
                        <p className="text-xs text-gray-400 font-light tracking-wide">{product.category}</p>
                      </div>
                      <span className="text-3xl font-serif italic text-[#111111]">{product.price.toFixed(3)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {view === 'gallery' && (
          <section className="pt-40 pb-40 px-6 md:px-16 min-h-screen">
            <div className="max-w-[1600px] mx-auto">
              <div className="mb-24 border-b border-black/5 pb-16">
                <span className="text-[#C2996B] font-bold tracking-[0.4em] uppercase text-[11px] mb-4 block">Visual Journey</span>
                <h2 className="text-7xl md:text-9xl font-serif italic tracking-tighter leading-none text-[#111111]">Atmosphere.</h2>
              </div>
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
                {galleryImages.map((img) => (
                  <div key={img.id} className="break-inside-avoid rounded-[2.5rem] overflow-hidden group relative shadow-sm hover:shadow-2xl transition-all duration-500">
                    <img src={img.url} className="w-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-10 text-white">
                      <h4 className="text-3xl font-serif italic">{img.title}</h4>
                    </div>
                  </div>
                ))}
                {/* Mock some additional images to fill the grid */}
                {[1, 2, 3, 4].map(i => (
                  <div key={`extra-${i}`} className="break-inside-avoid rounded-[2.5rem] overflow-hidden group relative shadow-sm h-96">
                    <img src={`https://images.unsplash.com/photo-${1440000000000 + (i * 1000000)}?w=800&auto=format`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* VISIT SECTION */}
        <section ref={contactRef} className="py-48 px-8 max-w-[1600px] mx-auto border-t border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
            <div className="lg:col-span-7">
              <h2 className="text-8xl font-serif italic mb-20 tracking-tighter">Visit Us.</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-20">
                <div className="space-y-8">
                  <span className="text-[11px] uppercase tracking-[0.4em] text-[#C2996B] font-bold">Location</span>
                  <p className="text-2xl font-light leading-snug">Shuwaikh industrial Block 1 St21 Building 71 Branch 18A Kuwait City, 70051, Kuwait<br />Kuwait City</p>
                </div>
                <div className="space-y-8">
                  <span className="text-[11px] uppercase tracking-[0.4em] text-[#C2996B] font-bold">Hours</span>
                  <p className="text-2xl font-light leading-snug">06:00 — 23:00<br />Open Daily</p>
                </div>
              </div>
              <div className="mt-24">
                <button className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.5em] text-[#C2996B] group">
                  View on Google Maps <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end items-start lg:items-end">
              <a href="mailto:hello@majz.com" className="text-4xl md:text-6xl font-serif italic border-b border-black/10 hover:border-[#C2996B] transition-all mb-12">hello@majz.com</a>
              <div className="flex gap-8">
                <Instagram size={24} className="text-gray-400 hover:text-black transition-colors cursor-pointer" />
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400">@MAJZ.kw</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#111111] text-white pt-40 pb-16 px-8 sm:px-16 overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-end mb-32">
            <div className="lg:col-span-8">
              <h2 className="text-[12vw] md:text-[8vw] font-serif italic leading-[0.8] tracking-tighter mb-12">
                Stay in <br />the <span className="text-[#C2996B]">Loop.</span>
              </h2>
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                <input type="text" placeholder="Your Email" className="bg-transparent border-b border-white/20 py-4 w-full md:w-96 text-lg focus:outline-none focus:border-[#C2996B] transition-colors" />
                <button className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.4em] text-[#C2996B] hover:text-white transition-colors">Join <ArrowUpRight size={18} /></button>
              </div>
            </div>
            <div className="lg:col-span-4 flex gap-20 lg:justify-end">
              <div className="flex flex-col gap-4 text-white/40 text-[10px] font-bold uppercase tracking-widest">
                <button onClick={() => setView('home')} className="text-left hover:text-white transition-colors">Home</button>
                <button onClick={() => setView('shop')} className="text-left hover:text-white transition-colors">Shop</button>
                <button onClick={() => setView('gallery')} className="text-left hover:text-white transition-colors">Gallery</button>
              </div>
              <div className="flex flex-col gap-4 text-white/40 text-[10px] font-bold uppercase tracking-widest">
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">TikTok</a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-16 flex flex-col lg:flex-row justify-between items-center gap-8">
            <span className="text-2xl font-bold tracking-[0.4em] uppercase">MAJZ</span>
            <p className="text-[9px] text-white/20 uppercase tracking-[0.4em]">© 2025 Boutique Co. — Kuwait</p>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:italic&family=Plus+Jakarta+Sans:wght@200;300;400;500;600;700&display=swap');
        
        html { scroll-behavior: smooth; }
        :root { font-family: 'Plus Jakarta Sans', sans-serif; }
        h1, h2, h3, h4, .font-serif { font-family: 'Instrument Serif', serif; }
        
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111111; }
        ::-webkit-scrollbar-thumb { background: #C2996B; }

        @keyframes slow-zoom {
            0% { transform: scale(1); }
            100% { transform: scale(1.1); }
        }
        .animate-slow-zoom {
            animation: slow-zoom 20s linear infinite alternate;
        }

        /* Fluid typography */
        @media (max-width: 640px) {
            .text-7xl { font-size: 3.5rem; }
            .text-8xl { font-size: 4.5rem; }
            .text-9xl { font-size: 5rem; }
        }
      `}} />
    </div>
  );
};

export default App;