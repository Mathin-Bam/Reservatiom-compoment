'use client';

import { Waves, Sparkles, Utensils, Wine, Compass, MapPin, Camera, Phone, ExternalLink } from 'lucide-react';

export function EditorialMenuHighlight({ onReserve }: { onReserve: () => void }) {
  return (
    <section id="menu" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#d4af37] uppercase tracking-widest">
            <Utensils className="w-3.5 h-3.5" />
            <span>From the Kitchen to the Table</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl text-[#fff2cc] leading-tight">
            Made for Gathering <br />
            <span className="italic gold-gradient-text font-normal">every reason to stay</span>
          </h2>

          <p className="text-sm text-[#94a3b8] font-light leading-relaxed">
            Fresh catches, handmade pasta, and generous plates arrive at the centre, ready to pass around the table.
          </p>

          {/* Menu Pillars list from website */}
          <div className="space-y-4 pt-4">
            {[
              { category: 'Seafood', vibe: 'Coastal catch / Served fresh', desc: 'Mediterranean wild sea bass, charcoal-grilled octopus, and red king prawns.' },
              { category: 'Pasta', vibe: 'Italian ease / Long lunch', desc: 'Handcrafted tagliolini with sea urchin, botargo, and lemon butter.' },
              { category: 'Plates', vibe: 'At the centre / Made to share', desc: 'Crudo platters, burrata with sea figs, and dry-aged coastal cuts.' },
              { category: 'Dessert', vibe: 'Last course / Something sweet', desc: 'Pistachio gelato brioche, chilled limoncello cream, and fresh summer berries.' },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl bg-[#081524]/60 border border-white/5 hover:border-[#d4af37]/30 transition-colors">
                <div className="flex items-center justify-between">
                  <h4 className="font-editorial text-xl text-[#fff2cc]">{item.category}</h4>
                  <span className="text-[10px] font-mono text-[#38bdf8] uppercase tracking-wider">{item.vibe}</span>
                </div>
                <p className="text-xs text-[#94a3b8] font-light mt-1">{item.desc}</p>
              </div>
            ))}
          </div>

          <button
            onClick={onReserve}
            className="mt-6 px-6 py-3.5 rounded-full bg-white/5 hover:bg-[#d4af37] hover:text-[#030a10] border border-[#d4af37]/40 text-xs font-mono tracking-widest uppercase transition-all duration-300 flex items-center space-x-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Reserve For Culinary Experience</span>
          </button>
        </div>

        {/* Right Gallery Showcase */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden border border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
                alt="Seafood table at Pier88"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030a10] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-4 left-4 text-xs font-mono text-[#fff2cc]">
                Fresh Mediterranean Red Prawns
              </div>
            </div>

            <div className="relative h-44 sm:h-56 rounded-3xl overflow-hidden border border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80"
                alt="Chilled Wine by the sea"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030a10] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-4 left-4 text-xs font-mono text-[#d4af37]">
                Vino e Note Wine Selection
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-8">
            <div className="relative h-44 sm:h-56 rounded-3xl overflow-hidden border border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                alt="Chef Raw Bar"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030a10] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-4 left-4 text-xs font-mono text-[#38bdf8]">
                Chef's Raw Bar & Crudo
              </div>
            </div>

            <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden border border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                alt="Sunset dinner tables"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030a10] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-4 left-4 text-xs font-mono text-[#f3e5ab]">
                Candlelit Shoreline Terrace
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EditorialSpacesShowcase() {
  return (
    <section id="spaces" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="text-xs font-mono text-[#d4af37] uppercase tracking-widest">
          The Coast Through Our Eyes
        </span>
        <h2 className="font-editorial text-4xl sm:text-5xl text-[#fff2cc] mt-2">
          Scenes by the Shore
        </h2>
        <p className="text-sm text-[#94a3b8] font-light mt-3">
          Explore the spaces, details, and moments that define the Coast experience. From architecture and cuisine to atmosphere, every perspective captures a different side of the destination.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: 'Oceanfront Terrace',
            subtitle: 'Elevated water deck',
            image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
          },
          {
            title: 'Private Sunset Cabana',
            subtitle: 'Dedicated horizon sanctuary',
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
          },
          {
            title: 'Shoreline Sunken Lounge',
            subtitle: 'Barefoot sand banquettes',
            image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="group relative h-96 rounded-3xl overflow-hidden border border-white/10 hover:border-[#d4af37]/50 transition-all duration-500"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030a10] via-[#030a10]/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-[10px] font-mono text-[#d4af37] uppercase tracking-wider">{item.subtitle}</span>
              <h3 className="font-editorial text-2xl text-[#fff2cc] mt-1">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function EditorialFooter() {
  return (
    <footer id="about" className="border-t border-white/10 bg-[#02070c] py-16 text-[#94a3b8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="font-editorial text-2xl tracking-[0.2em] text-[#fff2cc]">PIER 88</span>
              <span className="text-[10px] font-mono text-[#d4af37] bg-[#d4af37]/10 px-2 py-0.5 rounded border border-[#d4af37]/20">COAST</span>
            </div>
            <p className="text-xs font-light leading-relaxed">
              Pier88 Coast was created around the rhythm of the sea. From its atmosphere to its cuisine, every detail reflects a destination designed for long afternoons and memorable evenings.
            </p>
            <div className="text-[11px] font-mono text-[#d4af37]">
              Almaza Bay, Mediterranean Shore, Egypt
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-mono text-xs text-[#fff2cc] uppercase tracking-widest mb-4">Destinations</h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Pier88 Almaza Bay (Coast)</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Pier88 Gouna (Red Sea)</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Pier88 Pyramids (Giza)</a></li>
              <li><a href="#" className="hover:text-[#d4af37] transition-colors">Pier88 Nile (Zamalek)</a></li>
            </ul>
          </div>

          {/* The Group & Contact */}
          <div>
            <h4 className="font-mono text-xs text-[#fff2cc] uppercase tracking-widest mb-4">Contact & Concierge</h4>
            <ul className="space-y-2 text-xs font-light">
              <li className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#38bdf8]" />
                <a href="https://wa.me/201023288803" target="_blank" rel="noreferrer" className="hover:text-[#d4af37] transition-colors">
                  +20 102 328 8803 (WhatsApp)
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Camera className="w-3.5 h-3.5 text-[#d4af37]" />
                <a href="https://www.instagram.com/pier88coast/" target="_blank" rel="noreferrer" className="hover:text-[#d4af37] transition-colors">
                  @pier88coast
                </a>
              </li>
              <li>
                <span className="text-[#64748b]">Email: </span>
                <span className="text-[#cbd5e1]">reservations@pier88coast.com</span>
              </li>
            </ul>
          </div>

          {/* Group Credits */}
          <div>
            <h4 className="font-mono text-xs text-[#fff2cc] uppercase tracking-widest mb-4">The Group</h4>
            <p className="text-xs font-light leading-relaxed mb-3">
              Pier88 Coast is part of the Pier88 Group and MONARQ hospitality collective.
            </p>
            <div className="flex items-center space-x-3 text-xs font-mono text-[#d4af37]">
              <span>MONARQ.</span>
              <span>•</span>
              <span>PIER88 GROUP</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#64748b]">
          <div>© 2026 Pier88 Coast. All rights reserved. Destinations defined by the coast.</div>
          <div className="mt-2 sm:mt-0 flex space-x-4">
            <a href="#" className="hover:text-[#d4af37]">Privacy Policy</a>
            <a href="#" className="hover:text-[#d4af37]">Terms of Service</a>
            <a href="#" className="hover:text-[#d4af37]">Guest Guidelines</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
