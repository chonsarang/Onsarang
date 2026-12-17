import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { RefObject, useEffect, useState } from 'react';
import { ThemeConfig } from '../types/site';

interface ScrollBackdropProps {
  heroRef: RefObject<HTMLDivElement | null>;
  greetingRef: RefObject<HTMLDivElement | null>;
  worshipRef: RefObject<HTMLDivElement | null>;
  channelsRef: RefObject<HTMLDivElement | null>;
  heroImage: string;
  worshipImage: string;
  theme: ThemeConfig;
}

export function ScrollBackdrop({
  heroRef,
  greetingRef,
  worshipRef,
  channelsRef,
  heroImage,
  worshipImage,
  theme,
}: ScrollBackdropProps) {
  const prefersReducedMotion = useReducedMotion();
  const [heroImgError, setHeroImgError] = useState(false);
  const [worshipImgError, setWorshipImgError] = useState(false);

  useEffect(() => {
    setHeroImgError(false);
  }, [heroImage]);

  useEffect(() => {
    setWorshipImgError(false);
  }, [worshipImage]);

  // Continuous scroll-linked transitions for each section (compositor-only)
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const { scrollYProgress: greetingProgress } = useScroll({
    target: greetingRef,
    offset: ['start end', 'end start'],
  });

  const { scrollYProgress: worshipProgress } = useScroll({
    target: worshipRef,
    offset: ['start end', 'end start'],
  });

  const { scrollYProgress: channelsProgress } = useScroll({
    target: channelsRef,
    offset: ['start end', 'end start'],
  });

  // Hero: Clear, refined Hong Kong nightscape that softly dissolves into velvety charcoal on scroll
  const heroOpacity = useTransform(heroProgress, [0, 0.6, 1], [0.94, 0.48, 0]);
  const heroScale = useTransform(heroProgress, [0, 1], prefersReducedMotion ? [1.04, 1.04] : [1.04, 1.11]);
  const heroY = useTransform(heroProgress, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['0%', '5%']);

  // Greeting: Gentle, velvety ambient surface glow
  const greetingToneOpacity = useTransform(greetingProgress, [0, 0.35, 0.68, 1], [0, 0.9, 0.9, 0]);

  // Worship: Luminous cross of light gently blooms behind the schedule and fades out smoothly
  const worshipOpacity = useTransform(worshipProgress, [0, 0.24, 0.48, 0.72, 1], [0, 0.56, 0.74, 0.52, 0]);
  const worshipScale = useTransform(worshipProgress, [0, 1], prefersReducedMotion ? [1.02, 1.02] : [1.06, 1.01]);
  const worshipY = useTransform(worshipProgress, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['-2.5%', '2.5%']);

  // Channels: Soft ambient neutral wash leading into the footer
  const channelsToneOpacity = useTransform(channelsProgress, [0, 0.35, 0.8, 1], [0, 0.8, 0.8, 0.25]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ backgroundColor: theme.bgColor }}
    >
      {/* Layer 1: Hero Hong Kong Nightscape */}
      <motion.div
        className="absolute inset-0 will-change-[opacity,transform]"
        style={{ opacity: heroOpacity }}
      >
        <motion.div className="h-full w-full will-change-transform" style={{ scale: heroScale, y: heroY }}>
          {!heroImgError && heroImage ? (
            <img
              src={heroImage}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="h-full w-full object-cover object-[50%_48%]"
            />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(ellipse_at_50%_68%,rgba(255,255,255,0.1),transparent_65%)]" />
          )}
        </motion.div>

        {/* Soft velvety vertical scrim keeping the skyline clear while melting seamlessly into the base tone */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom,
              color-mix(in srgb, var(--site-bg) 70%, transparent) 0%,
              color-mix(in srgb, var(--site-bg) 34%, transparent) 30%,
              color-mix(in srgb, var(--site-bg) 20%, transparent) 58%,
              color-mix(in srgb, var(--site-bg) 68%, transparent) 84%,
              var(--site-bg) 100%)`,
          }}
        />

        {/* Subtle centered radial cushion behind hero typography for crisp contrast without dimming the skyline edges */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 58% 42% at 50% 42%,
              color-mix(in srgb, var(--site-bg) 46%, transparent) 0%,
              color-mix(in srgb, var(--site-bg) 16%, transparent) 58%,
              transparent 100%)`,
          }}
        />
      </motion.div>

      {/* Layer 2: Greeting Soft Ambient Tonal Wash */}
      <motion.div
        className="absolute inset-0 will-change-[opacity]"
        style={{
          opacity: greetingToneOpacity,
          background: `radial-gradient(ellipse 85% 65% at 50% 35%,
            color-mix(in srgb, var(--site-surface) 92%, rgba(255,255,255,0.03)) 0%,
            var(--site-bg) 78%)`,
        }}
      />

      {/* Layer 3: Worship Radiant Cross of Light */}
      <motion.div
        className="absolute inset-0 will-change-[opacity,transform]"
        style={{ opacity: worshipOpacity }}
      >
        <motion.div
          className="h-full w-full will-change-transform"
          style={{ scale: worshipScale, y: worshipY }}
        >
          {!worshipImgError && worshipImage ? (
            <img
              src={worshipImage}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setWorshipImgError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,248,235,0.18),transparent_60%)]" />
          )}
        </motion.div>

        {/* Gentle radial vignette: softly veils the bright center beam for readability while keeping the light cross luminous */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 48% 66% at 50% 48%,
              color-mix(in srgb, var(--site-bg) 24%, transparent) 0%,
              color-mix(in srgb, var(--site-bg) 52%, transparent) 60%,
              color-mix(in srgb, var(--site-bg) 88%, transparent) 100%)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom,
              var(--site-bg) 0%,
              color-mix(in srgb, var(--site-bg) 42%, transparent) 20%,
              color-mix(in srgb, var(--site-bg) 18%, transparent) 52%,
              color-mix(in srgb, var(--site-bg) 48%, transparent) 84%,
              var(--site-bg) 100%)`,
          }}
        />
      </motion.div>

      {/* Layer 4: Channels Soft Tonal Wash */}
      <motion.div
        className="absolute inset-0 will-change-[opacity]"
        style={{
          opacity: channelsToneOpacity,
          background: `radial-gradient(ellipse 80% 60% at 50% 48%,
            color-mix(in srgb, var(--site-surface) 90%, rgba(255,255,255,0.025)) 0%,
            var(--site-bg) 80%)`,
        }}
      />
    </div>
  );
}
