"use client";

// The GRIDEYE eye mark (the logo of the app) on the background of the app.
// logo-animated.svg is logo.svg with a 4 s loop: the eye blinks, looks left,
// looks right and goes back to the centre. Its CSS is in the file, so it plays
// in an <img>. With reduced motion, the <source> shows the still logo.svg. The
// animated file also stops its own loop with reduced motion.
export default function GrideyeWorkItem() {
  return (
    <div className="relative w-full h-full bg-[var(--color-grideye)] flex items-center justify-center overflow-hidden">
      <picture className="w-1/2">
        <source
          media="(prefers-reduced-motion: reduce)"
          srcSet="/grideye/logo.svg"
        />
        <img
          src="/grideye/logo-animated.svg"
          alt=""
          width={512}
          height={512}
          loading="lazy"
          decoding="async"
          className="block w-full h-auto"
        />
      </picture>
    </div>
  );
}
