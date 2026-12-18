"use client";
import { useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import { motion, useMotionValue } from 'framer-motion'

const BRAND_ICON_SRC = 'https://res.cloudinary.com/dqtzchlqj/image/upload/w_96,h_96,c_fit,f_png/v1796189829/shopify-app/brand/scalomatrix-icon.png'

// Logo only. Links to the other D2C pages live in the footer.
export default function Navbar() {
  const [isDark, setIsDark] = useState(false)
  const logoX = useMotionValue(0)
  const logoY = useMotionValue(0)

  // Detect if navbar is over the dark footer section — high performance, 0 layout thrashing
  useEffect(() => {
    let ticking = false;
    const checkDark = () => {
      const mainEl = document.querySelector('main');
      if (!mainEl) return;
      const mainBottom = mainEl.getBoundingClientRect().bottom;
      // If the white main section has scrolled above the navbar height
      setIsDark(mainBottom <= 81);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(checkDark);
      }
    };

    checkDark();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleMouseMove = useCallback((e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
    logoX.set((e.clientX - (left + width / 2)) * 0.2)
    logoY.set((e.clientY - (top + height / 2)) * 0.2)
  }, [logoX, logoY])

  const handleMouseLeave = useCallback(() => {
    logoX.set(0)
    logoY.set(0)
  }, [logoX, logoY])

  return (
    <header className="fixed left-[var(--m)] right-[var(--m)] top-0 z-50 flex justify-center">
      <nav
        className={`relative z-10 w-full flex items-center min-h-[65px] px-[10px] sm:px-[24px] py-[12.5px] transition-colors duration-300 backdrop-blur-md backdrop-saturate-200 border-b ${
          isDark ? 'bg-paper/5 border-white/10' : 'bg-paper/70 border-line'
        }`}
      >
        <motion.a
          href="/"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ x: logoX, y: logoY }}
          className={`group flex items-center gap-2.5 sm:gap-3 font-semibold tracking-tight select-none whitespace-nowrap ${isDark ? 'text-white' : 'text-ink'}`}
        >
          <Image
            src={BRAND_ICON_SRC}
            alt="scaloMATRIX Logo"
            width={34}
            height={34}
            unoptimized
            priority
            className="w-7 h-7 sm:w-8 sm:h-8 md:w-[34px] md:h-[34px] shrink-0 object-contain drop-shadow-[0_1px_3px_rgba(20,18,16,0.14)]"
          />
          <span className="text-[1.45rem] sm:text-[1.65rem] md:text-[1.85rem] font-display font-extrabold transition-colors duration-300 tracking-tight">
            <span className="text-[#FD5800]">scalo</span>
            <span className={isDark ? 'text-white' : 'text-ink'}>MATRIX</span>
          </span>
        </motion.a>

        <a
          href="/#book-call"
          className="btn-slide ml-auto flex items-center whitespace-nowrap text-[13px] sm:text-[14px] font-semibold px-3 sm:px-5 h-[40px] text-white bg-brand border border-brand hover:border-ink"
        >
          Book a free call
        </a>
      </nav>
    </header>
  )
}
