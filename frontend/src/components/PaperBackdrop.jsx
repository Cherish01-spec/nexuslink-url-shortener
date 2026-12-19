export default function PaperBackdrop() {
  return (
    <div className="paper-backdrop" aria-hidden="true">
      {/* ================================================================
          TOP-LEFT — 3 independent crisp layered paper sheets (oversized bleed)
          ================================================================ */}
      <div className="paper-corner paper-corner-tl">
        {/* Layer 1: Dusty blue torn sheet */}
        <svg className="paper-layer paper-layer--tl-dusty" viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M-60 -60 L410 -60 L388 18 C342 54 282 74 224 68 C172 62 132 98 100 144 C68 190 36 228 -60 248 Z"
            fill="#EDE6D6"
            transform="translate(2.2, 3.2)"
            filter="url(#edge-torn)"
          />
          <path
            d="M-60 -60 L408 -60 L386 16 C340 52 280 71 222 65 C170 59 130 95 98 141 C66 187 34 225 -60 245 Z"
            fill="url(#pat-dusty)"
            filter="url(#edge-torn)"
          />
        </svg>

        {/* Layer 2: Deep navy torn cardstock */}
        <svg className="paper-layer paper-layer--tl-navy" viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M-60 -60 L308 -60 L282 14 C236 42 190 54 142 80 C96 105 72 152 34 186 C10 208 -22 216 -60 220 Z"
            fill="#EAE2D2"
            transform="translate(2.2, 2.8)"
            filter="url(#edge-torn)"
          />
          <path
            d="M-60 -60 L306 -60 L280 12 C234 40 188 52 140 78 C94 103 70 150 32 184 C8 206 -24 214 -60 218 Z"
            fill="url(#pat-navy)"
            filter="url(#edge-torn)"
          />
        </svg>

        {/* Layer 3: Recycled kraft torn corner scrap */}
        <svg className="paper-layer paper-layer--tl-kraft" viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M-60 -60 L122 -60 L114 38 L92 64 L62 84 L36 100 L-60 118 Z"
            fill="#DFCFB4"
            transform="translate(2, 2.5)"
            filter="url(#edge-torn)"
          />
          <path
            d="M-60 -60 L120 -60 L112 36 L90 62 L60 82 L34 98 L-60 116 Z"
            fill="url(#pat-kraft)"
            filter="url(#edge-torn)"
          />
        </svg>

        {/* Crisp floating confetti, stars, and dots */}
        <svg className="paper-bits-layer" viewBox="0 0 430 270" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g className="paper-bit paper-strip paper-strip--a">
            <rect x="196" y="18" width="17" height="6.5" rx="0.6" transform="rotate(24 204.5 21.25)" fill="url(#pat-cream)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-strip paper-strip--b">
            <rect x="108" y="96" width="6.5" height="6.5" transform="rotate(-18 111.25 99.25)" fill="url(#pat-yellow)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-star paper-star--a">
            <path d="M138 118 L141 125 L149 128 L141 131 L138 139 L135 131 L127 128 L135 125 Z" fill="url(#pat-cream)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-dot paper-dot--a">
            <circle cx="72" cy="144" r="3.4" fill="url(#pat-cream)" />
          </g>
          <g className="paper-bit paper-dot paper-dot--b">
            <circle cx="238" cy="74" r="2.8" fill="url(#pat-yellow)" />
          </g>
          <g className="paper-bit paper-strip paper-strip--e">
            <path d="M168 68 L178 65 L176 72 L166 74 Z" fill="url(#pat-kraft)" filter="url(#edge-handcut)" />
          </g>
        </svg>
      </div>

      {/* ================================================================
          TOP-RIGHT — 3 independent crisp layered paper sheets (oversized bleed)
          ================================================================ */}
      <div className="paper-corner paper-corner-tr">
        {/* Layer 1: Deep navy sweep */}
        <svg className="paper-layer paper-layer--tr-navy" viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M520 -60 L48 -60 L72 12 C126 46 184 56 238 84 C292 112 332 170 388 206 C422 228 474 236 520 240 Z"
            fill="#EAE2D2"
            transform="translate(-2, 3.2)"
            filter="url(#edge-torn)"
          />
          <path
            d="M520 -60 L50 -60 L74 10 C128 44 186 54 240 82 C294 110 334 168 390 204 C424 226 476 234 520 238 Z"
            fill="url(#pat-navy)"
            filter="url(#edge-torn)"
          />
        </svg>

        {/* Layer 2: Dusty blue overlapping fold */}
        <svg className="paper-layer paper-layer--tr-dusty" viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M520 56 C446 62 390 88 366 130 C342 172 370 218 520 264 Z"
            fill="#ECE6DA"
            transform="translate(-2.2, 2.8)"
            filter="url(#edge-torn)"
          />
          <path
            d="M520 58 C448 64 392 90 368 132 C344 174 372 220 520 266 Z"
            fill="url(#pat-dusty)"
            filter="url(#edge-torn)"
          />
        </svg>

        {/* Layer 3: Recycled kraft corner scrap */}
        <svg className="paper-layer paper-layer--tr-kraft" viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M520 -60 L328 -60 L338 36 L360 60 L390 80 L422 98 L520 122 Z"
            fill="#DFCFB4"
            transform="translate(-2, 2.5)"
            filter="url(#edge-torn)"
          />
          <path
            d="M520 -60 L330 -60 L340 34 L362 58 L392 78 L424 96 L520 120 Z"
            fill="url(#pat-kraft)"
            filter="url(#edge-torn)"
          />
        </svg>

        <svg className="paper-bits-layer" viewBox="0 0 430 270" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g className="paper-bit paper-strip paper-strip--c">
            <rect x="276" y="28" width="15" height="6" rx="0.6" transform="rotate(-22 283.5 31)" fill="url(#pat-cream)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-strip paper-strip--d">
            <rect x="332" y="96" width="6.5" height="6.5" transform="rotate(30 335.25 99.25)" fill="url(#pat-yellow)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-star paper-star--b">
            <path d="M294 126 L297 134 L306 137 L297 140 L294 149 L291 140 L282 137 L291 134 Z" fill="url(#pat-cream)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-dot paper-dot--c">
            <circle cx="242" cy="86" r="3" fill="url(#pat-cream)" />
          </g>
          <g className="paper-bit paper-strip paper-strip--f">
            <path d="M366 142 L374 139 L373 148 L364 146 Z" fill="url(#pat-yellow)" filter="url(#edge-handcut)" />
          </g>
        </svg>
      </div>

      {/* ================================================================
          BOTTOM-LEFT — 3 independent crisp layered paper sheets (oversized bleed)
          ================================================================ */}
      <div className="paper-corner paper-corner-bl">
        {/* Layer 1: Dusty blue hill */}
        <svg className="paper-layer paper-layer--bl-dusty" viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M-60 94 C18 88 86 134 150 162 C214 190 290 186 354 228 C398 256 436 286 466 360 L-60 360 Z"
            fill="#EDE6D6"
            transform="translate(2.2, -3)"
            filter="url(#edge-torn)"
          />
          <path
            d="M-60 96 C18 90 86 136 150 164 C214 192 290 188 354 230 C398 258 436 288 466 360 L-60 360 Z"
            fill="url(#pat-dusty)"
            filter="url(#edge-torn)"
          />
        </svg>

        {/* Layer 2: Deep navy foreground sheet */}
        <svg className="paper-layer paper-layer--bl-navy" viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M-60 34 C16 62 72 124 128 180 C182 234 252 260 342 360 L-60 360 Z"
            fill="#E6DED0"
            transform="translate(2.2, -2.6)"
            filter="url(#edge-torn)"
          />
          <path
            d="M-60 36 C16 64 72 126 128 182 C182 236 252 262 342 360 L-60 360 Z"
            fill="url(#pat-navy)"
            filter="url(#edge-torn)"
          />
        </svg>

        {/* Layer 3: Kraft torn scrap */}
        <svg className="paper-layer paper-layer--bl-kraft" viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M-60 156 L22 178 L58 202 L86 238 L118 276 L154 360 L-60 360 Z"
            fill="#DFCFB4"
            transform="translate(2.2, -2.4)"
            filter="url(#edge-torn)"
          />
          <path
            d="M-60 158 L22 180 L58 204 L86 240 L118 278 L154 360 L-60 360 Z"
            fill="url(#pat-kraft)"
            filter="url(#edge-torn)"
          />
        </svg>

        <svg className="paper-bits-layer" viewBox="0 0 470 290" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g className="paper-bit paper-star paper-star--c">
            <path d="M58 104 L62 114 L73 118 L62 122 L58 133 L54 122 L43 118 L54 114 Z" fill="url(#pat-cream)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-strip paper-strip--g">
            <rect x="116" y="138" width="15" height="5.5" rx="0.6" transform="rotate(-14 123.5 140.75)" fill="url(#pat-cream)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-dot paper-dot--d">
            <circle cx="96" cy="96" r="3.4" fill="url(#pat-yellow)" />
          </g>
          <g className="paper-bit paper-strip paper-strip--h">
            <path d="M168 158 L178 154 L179 162 L169 164 Z" fill="url(#pat-yellow)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-dot paper-dot--e">
            <circle cx="204" cy="196" r="2.8" fill="url(#pat-cream)" />
          </g>
        </svg>
      </div>

      {/* ================================================================
          BOTTOM-RIGHT — 3 independent crisp layered paper sheets (your zoom!)
          ================================================================ */}
      <div className="paper-corner paper-corner-br">
        {/* Layer 1: Deep navy rolling cut hill */}
        <svg className="paper-layer paper-layer--br-navy" viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M560 54 C462 76 394 122 336 168 C278 212 206 236 140 282 C106 306 78 332 56 360 L560 360 Z"
            fill="#E6DED0"
            transform="translate(-2.2, -3)"
            filter="url(#edge-torn)"
          />
          <path
            d="M560 56 C462 78 394 124 336 170 C278 214 206 238 140 284 C106 308 78 334 56 360 L560 360 Z"
            fill="url(#pat-navy)"
            filter="url(#edge-torn)"
          />
        </svg>

        {/* Layer 2: Dusty blue foreground wave */}
        <svg className="paper-layer paper-layer--br-dusty" viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M560 118 C472 126 410 170 350 210 C292 248 238 274 172 360 L560 360 Z"
            fill="#EDE6D6"
            transform="translate(-2.2, -2.6)"
            filter="url(#edge-torn)"
          />
          <path
            d="M560 120 C472 128 410 172 350 212 C292 250 238 276 172 360 L560 360 Z"
            fill="url(#pat-dusty)"
            filter="url(#edge-torn)"
          />
        </svg>

        {/* Layer 3: Recycled kraft torn corner scrap */}
        <svg className="paper-layer paper-layer--br-kraft" viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M560 214 L468 230 L428 258 L398 300 L376 360 L560 360 Z"
            fill="#DFCFB4"
            transform="translate(-2, -2.4)"
            filter="url(#edge-torn)"
          />
          <path
            d="M560 216 L468 232 L428 260 L398 302 L376 360 L560 360 Z"
            fill="url(#pat-kraft)"
            filter="url(#edge-torn)"
          />
        </svg>

        <svg className="paper-bits-layer" viewBox="0 0 470 290" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g className="paper-bit paper-star paper-star--d">
            <path d="M392 158 L396 167 L406 170 L396 173 L392 183 L388 173 L378 170 L388 167 Z" fill="url(#pat-cream)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-strip paper-strip--i">
            <rect x="336" y="128" width="14" height="5.5" rx="0.6" transform="rotate(28 343 130.75)" fill="url(#pat-cream)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-dot paper-dot--f">
            <circle cx="418" cy="112" r="3.4" fill="url(#pat-yellow)" />
          </g>
          <g className="paper-bit paper-strip paper-strip--j">
            <path d="M292 178 L303 175 L302 183 L291 184 Z" fill="url(#pat-kraft)" filter="url(#edge-handcut)" />
          </g>
          <g className="paper-bit paper-dot paper-dot--g">
            <circle cx="272" cy="208" r="2.8" fill="url(#pat-yellow)" />
          </g>
        </svg>
      </div>

      {/* Free-drifting ambient micro paper flecks along the calm outer margins */}
      <div className="ambient-flecks">
        <span className="fleck fleck--1" />
        <span className="fleck fleck--2" />
        <span className="fleck fleck--3" />
        <span className="fleck fleck--4" />
        <span className="fleck fleck--5" />
        <span className="fleck fleck--6" />
        <span className="fleck fleck--7" />
        <span className="fleck fleck--8" />
      </div>
    </div>
  );
}
