import React, { useEffect, useRef, useState, useCallback } from 'react';

interface StrokeDef {
  id: string;
  d: string;
  duration: number; // in seconds
}

const STROKES: StrokeDef[] = [
  {
    id: 'ya',
    d: 'M 100 83 L 86 105 L 76 125 L 66 152 L 61 174 L 61 184 L 64 193 L 70 197 L 82 197 L 94 191 L 107 181 L 134 153 L 167 111 L 201 62 L 206 57 L 208 58 L 211 54 L 210 60 L 208 61 L 206 59 L 210 61 L 210 64 L 151 193 L 142 209 L 138 213 L 133 213 L 125 220 L 76 269 L 50 300 L 36 321 L 25 344 L 22 360 L 23 364 L 26 366 L 32 366 L 42 361 L 61 343 L 85 311 L 135 226 L 139 218 L 136 214 L 139 213 L 139 215 L 133 214 L 125 221 L 77 269 L 51 300 L 37 321 L 30 334 L 97 292 L 134 228 L 145 205 L 140 146 L 145 140 L 186 116 L 212 52 L 221 39 L 100 85 L 92 97 L 67 152 L 64 163',
    duration: 0.9,
  },
  {
    id: 'jat',
    d: 'M 179 190 L 180 183 L 185 175 L 198 163 L 204 162 L 206 164 L 205 171 L 200 174 L 185 190 L 180 191 L 198 177 L 206 176 L 205 172 L 207 180 L 210 183 L 216 183 L 226 176 L 234 166 L 236 167 L 238 165 L 237 168 L 239 168 L 239 177 L 231 195 L 225 198 L 219 207 L 197 251 L 193 265 L 192 277 L 198 277 L 203 271 L 215 247 L 231 203 L 231 197 L 224 201 L 202 241 L 198 251 L 234 189 L 240 175 L 245 173 L 252 165 L 259 162 L 258 173 L 260 174 L 267 171 L 273 163 L 282 156 L 283 147 L 273 147 L 260 162 L 273 148 L 282 159 L 282 164 L 285 169 L 290 169 L 295 166 L 306 151 L 312 148 L 314 131 L 313 122 L 306 123 L 284 133 L 304 156 L 301 160 L 314 157 L 312 149 L 313 146 L 315 160 L 320 164 L 332 163 L 347 152 L 324 119 L 320 118 L 314 122 L 320 119 L 322 110 L 327 104 L 331 95 L 328 103 L 329 114 L 324 118 L 332 113 L 350 107 L 243 153 L 239 164 L 242 157',
    duration: 0.8,
  },
  {
    id: 'satpati',
    d: 'M 369 217 L 369 225 L 376 229 L 390 229 L 403 226 L 429 216 L 446 207 L 466 193 L 477 181 L 481 173 L 481 164 L 469 151 L 463 151 L 450 145 L 393 129 L 384 124 L 377 117 L 375 111 L 377 100 L 382 91 L 404 68 L 434 47 L 461 33 L 493 23 L 507 24 L 511 29 L 511 34 L 502 51 L 507 43 L 570 75 L 563 91 L 561 101 L 555 109 L 547 109 L 515 121 L 513 122 L 513 131 L 508 132 L 499 141 L 491 142 L 472 149 L 471 152 L 479 160 L 492 157 L 496 143 L 506 150 L 499 157 L 493 158 L 513 144 L 518 154 L 523 154 L 528 151 L 542 132 L 545 130 L 546 132 L 548 131 L 547 130 L 554 112 L 564 99 L 566 100 L 564 101 L 569 102 L 632 81 L 661 73 L 669 73 L 669 83 L 663 93 L 659 95 L 662 95 L 659 113 L 639 131 L 635 131 L 632 123 L 630 122 L 626 124 L 617 134 L 612 132 L 610 129 L 602 132 L 598 129 L 601 122 L 601 117 L 598 114 L 591 116 L 579 129 L 574 127 L 575 123 L 576 128 L 574 128 L 576 129 L 571 136 L 565 136 L 555 145 L 549 144 L 548 130 L 557 144 L 565 137 L 571 137 L 556 189 L 567 154 L 581 144 L 588 142 L 599 132 L 598 130 L 601 132 L 599 127 L 601 116 L 593 116 L 574 132 L 613 133 L 614 131 L 615 134 L 620 132 L 630 123 L 632 113 L 627 111 L 617 119 L 611 129 L 618 119 L 643 129 L 654 117 L 658 115 L 662 125 L 664 126 L 669 126 L 675 123 L 685 112 L 689 110 L 692 103 L 689 111 L 690 116 L 695 120 L 704 119 L 718 110 L 708 62 L 683 68 L 678 68 L 674 64 L 676 58 L 680 56 L 685 46 L 680 57 L 680 61 L 676 61 L 675 64 L 677 64 L 677 66 L 680 62 L 679 65 L 675 66 L 672 74 L 669 74 L 671 74 L 671 76 L 673 74 L 673 79 L 670 82 L 673 80 L 664 92 L 675 68 L 724 58 L 743 56 L 574 69 L 564 91 L 515 133 L 514 132 L 516 135 L 514 143 L 515 142 L 508 133 L 462 151 L 459 155 L 428 169 L 403 184 L 387 196 L 373 210 L 370 216 L 374 210 L 403 185 L 417 137 L 462 153 L 382 123 L 378 119',
    duration: 1.5,
  },
  {
    id: 'underline',
    d: 'M 235 288 L 260 277 L 315 259 L 433 229 L 589 198 L 643 191 L 652 191 L 657 193',
    duration: 0.5,
  },
];

export const RealtimeSignature: React.FC = () => {
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const [penPos, setPenPos] = useState<{ x: number; y: number } | null>(null);
  const [isSigning, setIsSigning] = useState(false);
  const [fadeOpacity, setFadeOpacity] = useState(1);
  const animFrameRef = useRef<number | null>(null);
  const loopTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startSigningCycle = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    if (loopTimeoutRef.current) {
      clearTimeout(loopTimeoutRef.current);
    }

    const paths = pathRefs.current;
    if (!paths.length || paths.some(p => !p)) {
      setTimeout(() => startSigningCycle(), 150);
      return;
    }

    // Pre-calculate path lengths
    const lengths = paths.map(p => p!.getTotalLength());

    // Reset all paths to hidden (drawn by mask)
    paths.forEach((p, idx) => {
      if (p) {
        p.style.strokeDasharray = `${lengths[idx]}`;
        p.style.strokeDashoffset = `${lengths[idx]}`;
      }
    });

    setFadeOpacity(1);
    setIsSigning(true);

    // Initial pen position at start of first stroke
    try {
      const p0 = paths[0]!.getPointAtLength(0);
      setPenPos({ x: p0.x, y: p0.y });
    } catch (e) {}

    const totalDurations = STROKES.map(s => s.duration);
    const totalTime = totalDurations.reduce((a, b) => a + b, 0); // ~3.7s
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = (now - startTime) / 1000;

      let accumulatedTime = 0;

      for (let i = 0; i < STROKES.length; i++) {
        const strokeDur = STROKES[i].duration;
        const p = paths[i];
        const len = lengths[i];

        if (!p) continue;

        if (elapsed < accumulatedTime) {
          // Hasn't started yet
          p.style.strokeDashoffset = `${len}`;
        } else if (elapsed >= accumulatedTime + strokeDur) {
          // Finished this stroke
          p.style.strokeDashoffset = '0';
        } else {
          // Currently signing this stroke
          const strokeProgress = (elapsed - accumulatedTime) / strokeDur;
          const easedProgress = Math.min(1, Math.max(0, strokeProgress));
          const currentDist = easedProgress * len;
          p.style.strokeDashoffset = `${len - currentDist}`;

          try {
            const pt = p.getPointAtLength(currentDist);
            setPenPos({ x: pt.x, y: pt.y });
          } catch (e) {}
        }

        accumulatedTime += strokeDur;
      }

      if (elapsed < totalTime) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        // Complete the signature
        paths.forEach(p => {
          if (p) p.style.strokeDashoffset = '0';
        });
        setIsSigning(false);
        setPenPos(null);

        // Hold signature visible for 4.2 seconds, then smoothly fade and re-sign automatically!
        loopTimeoutRef.current = setTimeout(() => {
          setFadeOpacity(0); // Smooth 900ms fade-out transition

          loopTimeoutRef.current = setTimeout(() => {
            startSigningCycle(); // Re-trigger next signing loop automatically
          }, 950);
        }, 4200);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    // Initial delay before first signing begins
    const timer = setTimeout(() => {
      startSigningCycle();
    }, 600);

    return () => {
      clearTimeout(timer);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      if (loopTimeoutRef.current) {
        clearTimeout(loopTimeoutRef.current);
      }
    };
  }, [startSigningCycle]);

  return (
    <div
      className="absolute bottom-20 right-2 sm:bottom-8 sm:right-8 md:bottom-8 md:right-10 z-40 pointer-events-none select-none transition-opacity duration-1000"
      style={{
        opacity: fadeOpacity,
        transform: 'rotate(-8deg)',
        transformOrigin: 'bottom right',
      }}
      aria-hidden="true"
    >
      {/* Ambient background glow directly around the ink */}
      <div className="absolute inset-0 -m-3 rounded-full bg-gradient-to-r from-[#E0442E]/20 via-[#F5F5DC]/10 to-[#FF5140]/15 blur-lg pointer-events-none" />

      {/* SVG Canvas revealing pure handwriting without any enclosing window/card */}
      <div className="relative w-[130px] h-[66px] sm:w-[150px] sm:h-[76px] md:w-[170px] md:h-[86px] overflow-visible">
        <svg
          viewBox="0 0 768 390"
          className="w-full h-full overflow-visible filter drop-shadow-[0_2px_10px_rgba(224,68,46,0.3)]"
        >
          <defs>
            {/* Dynamic Mask that reveals the authentic signature */}
            <mask id="yajat-sig-bg-mask">
              <rect width="768" height="390" fill="black" />
              {STROKES.map((stroke, index) => (
                <path
                  key={stroke.id}
                  ref={el => (pathRefs.current[index] = el)}
                  d={stroke.d}
                  fill="none"
                  stroke="white"
                  strokeWidth="34"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
              {/* Dots on 'i' and crosses */}
              <circle cx="696" cy="83" r="16" fill="white" />
              <circle cx="246" cy="129" r="16" fill="white" />
            </mask>

            {/* Glowing Ink Pen Tip */}
            <radialGradient id="sig-pen-tip-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF5140" stopOpacity="1" />
              <stop offset="35%" stopColor="#E0442E" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#E0442E" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Authentic Signature image in Beige */}
          <image
            href="/signature-beige.png"
            xlinkHref="/signature-beige.png"
            width="768"
            height="390"
            mask="url(#yajat-sig-bg-mask)"
            className="select-none pointer-events-none opacity-95"
          />

          {/* Glowing Pen Tip gliding along the stroke path in real-time */}
          {isSigning && penPos && (
            <g transform={`translate(${penPos.x}, ${penPos.y})`}>
              {/* Outer soft ambient pulse */}
              <circle cx="0" cy="0" r="24" fill="url(#sig-pen-tip-glow)" className="animate-pulse" />
              {/* Core bright spark */}
              <circle cx="0" cy="0" r="5" fill="#F5F5DC" />
              <circle cx="0" cy="0" r="2.5" fill="#FF5140" />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
