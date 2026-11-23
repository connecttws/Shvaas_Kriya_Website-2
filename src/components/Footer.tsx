import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, ChevronRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#0E1338] border-t border-[#1718DF]/30 text-white pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info with Sacred Lotus Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 shadow-md border border-white/25 bg-[#1718DF] flex items-center justify-center">
                <img
                  src="/images/shvaas-logo.png"
                  alt="Shvaas Kriya Healing Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-sans text-xl font-bold tracking-wider text-white block">
                  Shvaas Kriya Healing
                </span>
                <span className="text-[10px] tracking-widest text-[#ffd875] uppercase font-sans font-semibold">
                  Breathe • Release • Reconnect
                </span>
              </div>
            </div>

            <p className="text-sm text-[#DFE6FC] leading-relaxed font-normal">
              A space to reconnect through breath, sound &amp; stillness. Explore mindful sessions, soulful healing journeys in Rishikesh, Pune &amp; Online, and learning journeys rooted in presence.
            </p>

            <div className="pt-2">
              <span className="text-[11px] uppercase tracking-widest text-[#22C55E] font-bold block mb-1 font-sans">
                Sanctuary Ethos
              </span>
              <span className="text-base font-sans font-semibold text-white flex items-center gap-1.5">
                <span>Breathe. Release. Reconnect</span>
                <span className="w-2 h-2 rounded-full bg-[#22C55E] inline-block" />
              </span>
            </div>
          </div>

          {/* Quick Links (Exact from reference site) */}
          <div className="space-y-3 font-sans">
            <h4 className="font-sans text-base font-bold text-[#ffd875] mb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-[#DFE6FC]">
              <li>
                <a href="#what-is-sound-healing" className="hover:text-white transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#ffd875]" />
                  <span>About Us</span>
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#ffd875]" />
                  <span>Gallery</span>
                </a>
              </li>
              <li>
                <a href="#therapies" className="hover:text-white transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#ffd875]" />
                  <span>Healing Therapies</span>
                </a>
              </li>
              <li>
                <a href="#training" className="hover:text-white transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#ffd875]" />
                  <span>Teacher Training</span>
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#ffd875]" />
                  <span>Contact Us</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Services (Exact from reference site) */}
          <div className="space-y-3 font-sans">
            <h4 className="font-sans text-base font-bold text-[#ffd875] mb-2">
              Services
            </h4>
            <ul className="space-y-2 text-xs text-[#DFE6FC]">
              <li>
                <a href="#therapies" className="hover:text-white transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#ffd875]" />
                  <span>Sound Healing</span>
                </a>
              </li>
              <li>
                <a href="#therapies" className="hover:text-white transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#ffd875]" />
                  <span>Ecstasy Dance</span>
                </a>
              </li>
              <li>
                <a href="#therapies" className="hover:text-white transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#ffd875]" />
                  <span>Harmonic Sound Therapy</span>
                </a>
              </li>
              <li>
                <a href="#sanctuary" className="hover:text-white transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#ffd875]" />
                  <span>3D Singing Bowl Altar</span>
                </a>
              </li>
              <li>
                <a href="#therapies" className="hover:text-white transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#ffd875]" />
                  <span>Chakra Alignment</span>
                </a>
              </li>
              <li>
                <a href="#therapies" className="hover:text-white transition flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#ffd875]" />
                  <span>Tibetan Sound Massage</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="space-y-3 font-sans">
            <h4 className="font-sans text-base font-bold text-[#ffd875] mb-2">
              Contact Us
            </h4>
            <div className="flex items-start gap-2.5 text-xs text-[#DFE6FC]">
              <MapPin className="w-4 h-4 text-[#ffd875] shrink-0 mt-0.5" />
              <span>
                Tapovan Riverside, Rishikesh &amp; Pune Sanctuaries, India
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#DFE6FC]">
              <Mail className="w-4 h-4 text-[#ffd875] shrink-0" />
              <a href="mailto:connect@shvaaskriyahealing.com" className="hover:text-white transition">
                connect@shvaaskriyahealing.com
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#DFE6FC]">
              <Phone className="w-4 h-4 text-[#ffd875] shrink-0" />
              <a href="tel:+919735953595" className="hover:text-white transition">
                +91 97359 53595
              </a>
            </div>

            {/* Direct WhatsApp Action Button */}
            <div className="pt-2">
              <a
                href="https://wa.me/919735953595"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1fb956] text-white text-xs font-bold shadow-md transition"
              >
                <span>WhatsApp Desk (+91 97359 53595)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#DFE6FC] gap-4">
          <div>
            Copyright © {new Date().getFullYear()} Shvaas Kriya Healing | All Rights Reserved
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#DFE6FC]/80">Rishikesh, Pune &amp; Online Sanctuary</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
