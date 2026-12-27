/**
 * Static backdrop: deep base, one soft cobalt wash, a hint of lime in the
 * bottom corner and a quiet grid that fades out down the page. No animation,
 * no cursor tracking and no client-side JavaScript.
 */
export default function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030407]"
    >
      {/* Soft cobalt glow behind the hero, with a faint lime tint bottom-right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 12% 0%, rgba(21, 88, 201, 0.32) 0%, rgba(21, 88, 201, 0.10) 45%, transparent 74%), radial-gradient(45% 40% at 94% 100%, rgba(212, 255, 36, 0.06) 0%, transparent 70%)',
        }}
      />

      {/* Faint grid, strongest at the top and fading into the page base */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(244, 245, 248, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(244, 245, 248, 0.05) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 90% 60% at 50% 0%, black 0%, transparent 82%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 60% at 50% 0%, black 0%, transparent 82%)',
        }}
      />

      {/* Hairline cobalt accent at the very top */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1558C9]/60 to-transparent" />

      {/* Gentle vignette to keep edges dark and text readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(3,4,7,0.7)_100%)]" />
    </div>
  );
}
