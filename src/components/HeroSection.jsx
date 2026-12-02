import { HERO_IMAGE } from '../data/siteData';

export function HeroSection() {
  return (
    <section id="home" className="relative w-full bg-[#0b0b0b] border-b border-white/[0.16]">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6">
        <div className="relative w-full aspect-[1600/808] overflow-hidden bg-[#0b0b0b]">
          <img
            src={HERO_IMAGE}
            alt="B3 Construction — Your Land. Your Vision. Built By B3. Custom metal buildings, ranch improvements and property construction across North Central Texas."
            loading="eager"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-bottom block select-none"
          />
        </div>
      </div>
    </section>
  );
}
