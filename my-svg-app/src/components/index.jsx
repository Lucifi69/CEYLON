import { useEffect, useState } from 'react';
import Logo from '../assets/logo.jpg';
import StoreImage from '../assets/place.png';

export default function Index() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#0f0a05] text-[#f5f0e8] font-lato overflow-x-hidden">
      
      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-12 py-5 transition-all duration-300 border-b border-[#c9a84c]/10
        ${scrolled ? 'bg-[#0f0a05]/95 backdrop-blur-md' : 'bg-transparent'}`}>

        <img src={Logo} alt="Ceylon Coffee Club" className="h-12 md:h-14 w-auto" />

        <ul className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium tracking-wider">
          <li><a href="#menu" className="hover:text-[#c9a84c] transition">Menu</a></li>
          <li><a href="#visit" className="hover:text-[#c9a84c] transition">Visit Us</a></li>
          <li><a href="#origin" className="hover:text-[#c9a84c] transition">Our Story</a></li>
          <li><a href="#experience" className="hover:text-[#c9a84c] transition">Experience</a></li>
        </ul>

        <a href="#visit" className="border border-[#c9a84c] text-[#c9a84c] px-5 py-2.5 text-sm font-medium tracking-wider hover:bg-[#c9a84c] hover:text-black transition">
          Order now
        </a>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center relative px-6 bg-[#0f0a05] overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="absolute border border-[#e8c07d]/30 rounded-full animate-ringPulse" style={{ width: 520, height: 520 }} />
          <div className="absolute border border-[#e8c07d]/25 rounded-full animate-ringPulse" style={{ width: 720, height: 720, animationDelay: '1.2s' }} />
          <div className="absolute border border-[#e8c07d]/20 rounded-full animate-ringPulse" style={{ width: 940, height: 940, animationDelay: '2.5s' }} />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto pt-16">
          <div className="inline-flex items-center gap-3 text-[#c9a84c] text-sm tracking-[3px] mb-6">
            <div className="h-px w-12 bg-[#c9a84c]"></div>
            GINGOOG CITY
            <div className="h-px w-12 bg-[#c9a84c]"></div>
          </div>

          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl leading-none mb-4">
            Ceylon<br />
            <span className="text-[#e8c07d]">Coffee Club</span>
          </h1>

          <p className="text-base md:text-lg lg:text-xl max-w-md mx-auto text-[#d4c3a8] leading-relaxed px-4">
            Where every sip begins a story — brewed from the finest Sri Lankan coffee beans, crafted with devotion in the heart of Gingoog.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <a href="#menu" className="bg-[#c9a84c] hover:bg-[#e8c07d] text-black px-10 py-4 font-medium tracking-wider transition">Explore Menu</a>
            <a href="#visit" className="border border-[#c9a84c] text-[#c9a84c] px-10 py-4 font-medium tracking-wider hover:bg-white/10 transition">Find Us</a>
          </div>
        </div>
      </section>

           {/* ====================== OUR STORY ====================== */}
      <section id="origin" className="py-16 md:py-24 px-6 bg-black relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
          <div className="absolute border border-[#e8c07d]/25 rounded-full animate-ringPulse" style={{ width: 600, height: 600 }} />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
            
            {/* Image - First on Mobile, Left on Desktop */}
            <div className="order-1 md:order-1">
              <img 
                src={StoreImage} 
                alt="Ceylon Coffee Club Gingoog" 
                className="w-full rounded-xl shadow-2xl"
              />
            </div>

            {/* Text Content - Second on Mobile, Right on Desktop */}
            <div className="order-2 md:order-2">
              <p className="text-[#c9a84c] tracking-widest text-sm mb-3">OUR STORY</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6">
                Born from the<br />Hills of Sri Lanka
              </h2>
              <p className="text-[#d4c3a8] leading-relaxed mb-6 text-base md:text-lg">
                Ceylon Coffee Club traces its roots to the storied coffee plantations of Sri Lanka — where Arabica and Robusta beans have been cultivated since 1824.
              </p>
              <p className="text-[#d4c3a8] leading-relaxed text-base md:text-lg">
                Now in the heart of Gingoog City, we bring that centuries-old tradition to Northern Mindanao.
              </p>

              <div className="mt-10 inline-block bg-[#c9a84c] text-black px-8 py-3 rounded-full font-medium text-lg">
                Since 1824
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MENU - WHAT WE SERVE */}
      <section id="menu" className="py-16 md:py-24 px-6 bg-[#1a120b] relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
          <div className="absolute border border-[#e8c07d]/20 rounded-full animate-ringPulse" style={{ width: 800, height: 800 }} />
        </div>

        <div className="max-w-5xl mx-auto text-center mb-12 relative z-10">
          <p className="text-[#c9a84c] tracking-widest text-sm mb-4">WHAT WE SERVE</p>
          <h2 className="text-4xl md:text-5xl font-serif">Crafted with<br />Passion &amp; Precision</h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {[
            { num: "01", title: "Signature Brews", desc: "Americano, Flat White, Cappuccino — rich Ceylon blends.", price: "FROM ₱89" },
            { num: "02", title: "Iced Frappes", desc: "Spanish Latte, Salted Caramel, Matcha and more.", price: "FROM ₱109" },
            { num: "03", title: "Cakes & Pastries", desc: "Blueberry cheesecake, strawberry shortcake, and more.", price: "FROM ₱65" }
          ].map((item) => (
            <div key={item.num} className="bg-[#2b1d10] p-8 border border-[#c9a84c]/10 hover:border-[#c9a84c]/40 transition group">
              <div className="text-[#c9a84c]/30 text-6xl md:text-7xl font-serif mb-4 group-hover:text-[#c9a84c]/50 transition">{item.num}</div>
              <h3 className="text-xl md:text-2xl font-serif mb-3">{item.title}</h3>
              <p className="text-[#d4c3a8] mb-6 text-sm md:text-base">{item.desc}</p>
              <p className="text-[#c9a84c] font-medium">{item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-16 md:py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
          <div className="absolute border border-[#e8c07d]/25 rounded-full animate-ringPulse" style={{ width: 700, height: 700 }} />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="text-[#c9a84c] tracking-widest text-sm mb-4">THE EXPERIENCE</p>
          <h2 className="text-4xl md:text-5xl font-serif mb-8">More Than a Coffee Shop</h2>
          <p className="text-[#d4c3a8] text-base md:text-lg max-w-2xl mx-auto">
            Ceylon Coffee Club Gingoog is a place where the aroma of freshly brewed Sri Lankan coffee mingles with warm conversations and the quiet comfort of a well-designed space.
          </p>
        </div>
      </section>

            {/* ====================== VISIT US ====================== */}
      <section id="visit" className="py-16 md:py-24 px-6 bg-black relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
          <div className="absolute border border-[#e8c07d]/25 rounded-full animate-ringPulse" style={{ width: 650, height: 650 }} />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
            
            {/* Left Side - Big Title */}
            <div>
              <p className="text-[#c9a84c] tracking-widest text-sm mb-4 flex items-center gap-4">
                <span className="flex-1 h-px bg-[#c9a84c]/40"></span>
                VISIT US
                <span className="flex-1 h-px bg-[#c9a84c]/40"></span>
              </p>
              <h2 className="text-5xl md:text-6xl font-serif leading-none">
                Find Your<br />Perfect Cup
              </h2>
            </div>

            {/* Right Side - Details */}
            <div className="space-y-10 text-[#d4c3a8]">
              <div>
                <p className="text-[#c9a84c] text-sm tracking-widest mb-2">LOCATION</p>
                <p className="text-2xl text-white">Gingoog City</p>
                <p>Northern Mindanao, Philippines</p>
              </div>

              <div>
                <p className="text-[#c9a84c] text-sm tracking-widest mb-2">HOURS</p>
                <p className="text-2xl text-white">Open Daily</p>
                <p>9:00 AM – 10:00 PM</p>
              </div>

              <div>
                <p className="text-[#c9a84c] text-sm tracking-widest mb-2">SERVICES</p>
                <p className="text-xl text-white">Dine-in • Takeout</p>
                <p>Delivery available via Expressbee</p>
                <p className="mt-1">45–60 min • ₱59 delivery fee</p>
              </div>
            </div>
          </div>

          {/* Centered Button for ALL screen sizes */}
          <div className="flex justify-center mt-16">
            <a 
              href="https://expressbeenow.com/merchants/ceylon-coffee-club/" 
              target="_blank" 
              className="bg-[#c9a84c] hover:bg-[#e8c07d] text-black px-12 py-4 font-medium tracking-wider transition text-center"
            >
              Order Delivery
            </a>
          </div>
        </div>
      </section>

      {/* CTA & FOOTER */}
      <section className="py-20 md:py-28 px-6 text-center bg-black border-t border-[#c9a84c]/10 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <div className="absolute border border-[#e8c07d]/30 rounded-full animate-ringPulse" style={{ width: 800, height: 800 }} />
        </div>
        <div className="relative z-10">
          <p className="text-[#c9a84c] tracking-widest text-sm mb-4">YOUR TABLE AWAITS</p>
          <h2 className="text-5xl md:text-6xl font-serif mb-6">Begin Your Ceylon Ritual Today</h2>
          <p className="text-[#d4c3a8] mb-10 max-w-md mx-auto">Brewed from Sri Lanka. Served with heart. Right here in Gingoog.</p>
          <a href="#menu" className="bg-[#c9a84c] text-black px-12 py-5 inline-block font-medium tracking-wider">
            Explore The Menu
          </a>
        </div>
      </section>

      <footer className="py-10 px-6 text-center text-sm text-[#c9a84c]/70 border-t border-[#c9a84c]/10">
        © 2025 Ceylon Coffee Club • Gingoog City
      </footer>
    </div>
  );
}