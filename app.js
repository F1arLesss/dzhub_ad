(() => {
  'use strict';

  /* ===========================================================
     1. EMBEDDED AUTHENTIC ASSETS (Zero external dependencies)
     =========================================================== */
  const SMOOFY_DATA_URI = 'data:image/png;base64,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';
  const LOGO_DATA_URI = 'data:image/jpeg;base64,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';

  // Book-with-checkmark vector icon ONLY (matching logo.JPG without text)
  const BOOK_ICON_SVG = `<svg viewBox="0 0 100 92" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 19V73C12 75.5 14 77 16.5 77H41C44 77 45.5 81 50 81C54.5 81 56 77 59 77H83.5C86 77 88 75.5 88 73V19C88 16.8 86.2 15.5 84 15.5H81" stroke="#233352" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12 19C12 16.8 13.8 15.5 16 15.5H19" stroke="#233352" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M50 18C42 10.5 28 9.5 19 11.5V69.5C28 67.5 42 68.5 50 75C58 68.5 72 67.5 81 69.5V11.5C72 9.5 58 10.5 50 18Z" fill="#ffffff" stroke="#233352" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="50" y1="18" x2="50" y2="33" stroke="#233352" stroke-width="4.2" stroke-linecap="round"/>
    <line x1="50" y1="62" x2="50" y2="75" stroke="#233352" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M38.5 44.5L46 52L63.5 34.5" stroke="#233352" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M38.5 44.5L46 52L63.5 34.5" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

  // Dense Seamless Math Doodle Mask SVG (authentic Telegram iOS formula wallpaper)
  let DOODLE_MASK_URI = '';
  function buildDoodleSvgDataUri() {
    if (DOODLE_MASK_URI) return DOODLE_MASK_URI;
    const W = 420, H = 420;
    const FNT = 'Segoe Print, Chalkboard SE, Bradley Hand, Trebuchet MS, sans-serif';
    const items = [];

    const add = (x, y, rot, body) => {
      const put = (ox, oy) => {
        const tf = rot ? `translate(${ox},${oy}) rotate(${rot})` : `translate(${ox},${oy})`;
        items.push(`<g transform="${tf}">${body}</g>`);
      };
      put(x, y);
      const nearL = x < 48, nearR = x > W - 115, nearT = y < 44, nearB = y > H - 64;
      if (nearL) put(x + W, y);
      if (nearR) put(x - W, y);
      if (nearT) put(x, y + H);
      if (nearB) put(x, y - H);
      if (nearL && nearT) put(x + W, y + H);
      if (nearR && nearB) put(x - W, y - H);
      if (nearL && nearB) put(x + W, y - H);
      if (nearR && nearT) put(x - W, y + H);
    };

    const txt = (s, sz = 11.2, x = 0, y = 0) =>
      `<text x="${x}" y="${y}" font-family="${FNT}" font-size="${sz}" letter-spacing="-0.25" fill="#000" stroke="none">${s}</text>`;

    const frac = (lhs, num, den, rhs = '', w = 30, sz = 9.5) => {
      const lx = lhs ? Math.round(lhs.length * sz * 0.56) + 3 : 0;
      const cx = lx + w / 2;
      let out = '';
      if (lhs) out += txt(lhs, sz + 0.6, 0, 3);
      out += `<text x="${cx}" y="-2.5" text-anchor="middle" font-family="${FNT}" font-size="${sz}" fill="#000" stroke="none">${num}</text>`;
      out += `<line x1="${lx}" y1="0.5" x2="${lx + w}" y2="0.5" stroke="#000" stroke-width="1.25"/>`;
      out += `<text x="${cx}" y="11" text-anchor="middle" font-family="${FNT}" font-size="${sz}" fill="#000" stroke="none">${den}</text>`;
      if (rhs) out += txt(rhs, sz + 0.6, lx + w + 4, 3);
      return out;
    };

    const root = (pre, inner, post = '', w = 50, idx = '', sz = 10) => {
      const rx = pre ? Math.round(pre.length * sz * 0.54) + 2 : 0;
      let out = pre ? txt(pre, sz + 0.6, 0, 3) : '';
      if (idx) out += txt(idx, 7, rx - 1, -4);
      out += `<path d="M${rx} 2 l2.5 -1.5 l3.5 7 l4.5 -16 h${w}" fill="none" stroke="#000" stroke-width="1.25"/>`;
      out += txt(inner, sz, rx + 12, 3);
      if (post) out += txt(post, sz, rx + 13 + w, 3);
      return out;
    };

    const limExpr = (sub, num, den, eq = '', w = 32) => {
      let out = txt('lim', 11, 0, 1);
      out += txt(sub, 7.6, -1, 10);
      const fx = 24;
      out += `<g transform="translate(${fx},0)">${frac('', num, den, eq, w, 9.2)}</g>`;
      return out;
    };

    const intExpr = (num, den, tail, w = 26) => {
      let out = `<path d="M7 -12 c-2.5 -2.5 -4.2 1 -2.5 11.5 c1.5 9 -0.5 13 -3 11.5" fill="none" stroke="#000" stroke-width="1.45"/>`;
      if (den) {
        out += `<g transform="translate(10,0)">${frac('', num, den, tail, w, 9.2)}</g>`;
      } else {
        out += txt(`${num} ${tail}`, 10, 11, 3);
      }
      return out;
    };

    // Band 1 (y ~ 18..36)
    add(12, 24, -4, txt('(a ± b)² = a² ± 2ab + b²', 11));
    add(144, 22, 3, txt('e = cos x + tg x', 10.5));
    add(240, 22, -3, frac('', 'd', 'dx', 'eˣ = eˣ', 17, 9.2));
    add(312, 24, 4, txt('C = 2πR', 10.5));
    add(388, 28, 8, `<circle cx="0" cy="0" r="17" fill="none"/><ellipse cx="0" cy="0" rx="17" ry="5.5" fill="none" stroke-dasharray="2.2,2.2"/><ellipse cx="0" cy="0" rx="7" ry="17" fill="none"/><path d="M-11 -9 l6 -5 M-14 -4 l10 -8" stroke-width="1"/>`);

    // Band 2 (y ~ 52..72)
    add(10, 56, 4, root('', '2(b²+c²) − a²', '', 72, '', 9.5));
    add(116, 54, -4, txt('D = b² − 4ac', 11));
    add(196, 56, 3, txt('(u ± v)′ = u′ ± v′', 10));
    add(296, 58, -5, frac('f(x) =', '√x', '2a', '', 22, 9.5));
    add(368, 66, 4, txt('Δy', 9, 0, -4) + `<line x1="-1" y1="-1" x2="15" y2="-1" stroke="#000" stroke-width="1.1"/>` + txt('Δx', 9, 0, 8.5) + txt('= f′', 9.5, 17, 2));

    // Band 3 (y ~ 88..118)
    add(16, 86, 0, `<polygon points="10,0 38,0 48,11 0,11"/><polygon points="0,11 48,11 48,36 0,36"/><line x1="10" y1="0" x2="10" y2="25" stroke-dasharray="2.4,2.4"/><line x1="0" y1="36" x2="10" y2="25" stroke-dasharray="2.4,2.4"/><line x1="10" y1="25" x2="38" y2="25" stroke-dasharray="2.4,2.4"/><line x1="38" y1="0" x2="38" y2="25" stroke-dasharray="2.4,2.4"/><line x1="38" y1="25" x2="48" y2="36" stroke-dasharray="2.4,2.4"/>`);
    add(78, 94, -3, txt('aₙ = a₁ + d·(n−1)', 10.5));
    add(186, 102, 2, `<line x1="-22" y1="12" x2="26" y2="12"/><line x1="0" y1="22" x2="0" y2="-20"/><path d="M-19 16 Q0 -26 20 16" stroke-width="1.25"/><path d="M22 10 l4 2 l-4 2 M-2 -16 l2 -4 l2 4"/>` + txt('sin α', 8, 5, -11));
    add(254, 96, -4, frac('logₐ b =', '1', 'log_b a', '', 32, 9.2));
    add(358, 102, 5, txt('y = ctg x', 10.5));

    // Band 4 (y ~ 132..158)
    add(14, 142, -5, frac('tg x =', 'sin x', 'cos x', '', 28, 9.5));
    add(98, 138, 3, txt('(x²+a) = (y/2)² − ∛9', 10));
    add(214, 140, 0, `<path d="M2 -14 Q-4 0 2 14 M42 -14 Q48 0 42 14" fill="none" stroke-width="1.3"/>` + txt('0 1 0', 8, 6, -6) + txt('1 0 1', 8, 6, 3) + txt('0 1 1', 8, 6, 12));
    add(278, 132, -4, `<rect x="0" y="6" width="21" height="21"/><path d="M0 6 l9 -7 h21 l-9 7 M30 -1 v21 l-9 7"/><path d="M9 -1 v21 M0 27 l9 -7 h21" stroke-dasharray="2.2,2.2"/><path d="M3 25 L19 9 M9 27 L21 15 M1 18 L13 6" stroke-width="0.9"/>`);
    add(334, 142, 4, frac('x₁+x₂ =', '−b', 'a', '', 20, 9.2));

    // Band 5 (y ~ 172..198)
    add(16, 174, 4, `<polygon points="0,24 38,24 38,0"/><polyline points="32,24 32,18 38,18"/><path d="M9 24 a9 9 0 0 0 -4 -6"/>` + txt('α', 8.2, 12, 21) + txt('c', 8.5, 13, 10));
    add(72, 178, -3, txt('xᵃ · xᵇ = xᵃ⁺ᵇ', 10.5));
    add(162, 176, 3, txt('cos 2x = cos²x − sin²x', 10.2));
    add(284, 178, -4, frac('', 'xᵃ', 'yᵃ', '= (x/y)ᵃ', 16, 9.2));
    add(362, 180, 5, root('', '2ab', '', 26, '', 10));

    // Band 6 (y ~ 210..242)
    add(14, 224, -3, `<line x1="-8" y1="0" x2="52" y2="0"/><line x1="22" y1="-16" x2="22" y2="18"/><path d="M-2 0 Q10 -20 22 0 T46 0" stroke-width="1.35"/>` + txt('π', 8, 43, 9));
    add(82, 218, 3, txt('a² − b² = (a−b)(a+b)', 10.2));
    add(194, 218, -14, `<ellipse cx="8" cy="14" rx="6" ry="12"/><ellipse cx="42" cy="14" rx="6" ry="12" stroke-dasharray="2.2,2.2"/><path d="M42 2 a6 12 0 0 1 0 24"/><line x1="8" y1="2" x2="42" y2="2"/><line x1="8" y1="26" x2="42" y2="26"/>`);
    add(262, 220, 3, intExpr('uᵃ⁺¹', 'a + 1', '+ C', 32));
    add(384, 224, -4, `<circle cx="0" cy="0" r="17"/><line x1="-15" y1="-6" x2="15" y2="8"/><line x1="-10" y1="13" x2="12" y2="-11"/><circle cx="1" cy="1" r="1.5" fill="#000"/>` + txt('AO·OB', 7.5, -14, -20));

    // Band 7 (y ~ 256..286)
    add(12, 264, 3, frac('', 'sin x', '2 sin x − 1', '', 48, 9.2));
    add(94, 260, -5, `<circle cx="15" cy="0" r="15"/><path d="M15 0 L15 -15 M15 0 L28 7 M15 0 L4 11 M16 -10 l8 4 M16 -5 l10 5 M19 2 l7 3" stroke-width="1.05"/>`);
    add(142, 262, 2, frac('Sₙ =', 'a₁ + aₙ', '2', '· n', 34, 9.4));
    add(240, 262, -4, root('', 'n−1 / n+5', '', 52, '', 9.2));
    add(332, 264, 4, txt('bₙ² = bₙ₋₁·bₙ₊₁', 10));

    // Band 8 (y ~ 298..328)
    add(14, 304, -7, `<rect x="0" y="0" width="60" height="12" rx="1"/><path d="M6 0 v5 M12 0 v3 M18 0 v5 M24 0 v3 M30 0 v5 M36 0 v3 M42 0 v5 M48 0 v3 M54 0 v5" stroke-width="1"/>`);
    add(90, 306, 2, root('S_Δ =', 'p(p−a)(p−b)(p−c)', '', 88, '', 9.4));
    add(224, 304, -3, limExpr('x→0', 'sin x', 'x', '= 1', 26));
    add(322, 294, 5, `<ellipse cx="16" cy="28" rx="15" ry="5.5"/><path d="M1 28 L16 0 L31 28"/><line x1="16" y1="0" x2="16" y2="28" stroke-dasharray="2.2,2.2"/>`);
    add(368, 310, -4, txt('e ≈ 2,718', 10));

    // Band 9 (y ~ 344..376)
    add(14, 344, 3, `<path d="M6 -6 c-4 0 -3 7 -6 8 c3 1 2 8 6 8" fill="none" stroke-width="1.3"/>` + txt('ax + by = c', 8.5, 10, -1) + txt('x − y + z = 1', 8.5, 10, 10));
    add(96, 340, -4, `<polygon points="16,0 32,14 16,32 0,14"/><line x1="0" y1="14" x2="32" y2="14" stroke-dasharray="2.2,2.2"/><line x1="16" y1="0" x2="12" y2="18"/><line x1="12" y1="18" x2="16" y2="32"/>`);
    add(146, 350, 2, frac('', 'a', 'sin α', '=', 24, 9.2) + `<g transform="translate(36,0)">${frac('', 'b', 'sin β', '= 2R', 24, 9.2)}</g>`);
    add(266, 348, -3, `<line x1="-16" y1="0" x2="20" y2="0"/><line x1="0" y1="-16" x2="0" y2="18"/><path d="M3 -13 Q4 -2 17 -2 M-3 15 Q-4 2 -14 2" stroke-width="1.25"/>` + txt('y=1/x', 7.6, 5, -10));
    add(336, 356, 4, txt('S = πR²', 10.2));

    // Band 10 (y ~ 388..410)
    add(16, 394, -2, intExpr('A', 'x−a', 'dx = A·ln|x−a|+C', 22));
    add(156, 396, 3, txt('sin²α + cos²α = 1', 10.2));
    add(264, 394, -4, limExpr('n→∞', '√(n³+1)', '3n+2', '', 34));
    add(350, 396, 4, txt('a² + b² = c²', 10.2));

    // Interstitial micro-fillers (eliminating blank gaps without clutter)
    const fillers = [
      [124, 38, '//', -12], [220, 38, 'x > 0', 4], [104, 74, '⇒', -8], [264, 76, 'n ∈ ℕ', 5],
      [70, 120, '•', 0], [164, 118, '//', 15], [344, 122, '∠α', -6], [76, 158, '⊥', 0],
      [182, 158, '∃ x', -5], [272, 160, '∥', 8], [62, 200, 'n!', -6], [142, 200, '∀ x ∈ ℝ', 4],
      [246, 198, '//', -14], [340, 202, 'tg(-x)', 5], [70, 244, '•', 0], [166, 244, 'x² > 0', -4],
      [242, 246, 'Cₙᵏ', 6], [334, 244, '//', 12], [74, 286, 'ln e = 1', -5], [212, 286, 'Σ xᵢ', 4],
      [304, 284, 'Δt', -6], [82, 330, '•', 0], [200, 328, '//', -10], [292, 328, '1+tg²α', 4],
      [76, 376, 'R₀=3πL', -4], [244, 376, '∠β', 6], [322, 378, '⇒', -5], [136, 412, '//', 8]
    ];
    for (const [fx, fy, ft, fr] of fillers) {
      add(fx, fy, fr, txt(ft, 8.8));
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><g fill="none" stroke="#000" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${items.join('')}</g></svg>`;
    DOODLE_MASK_URI = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    return DOODLE_MASK_URI;
  }

  /* Real Apple Color Emoji PNGs (extracted from iPhone screenshots, zero external dependencies) */
  const APPLE_EMOJI_PNG = {
    "🎓": "data:image/png;base64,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",
    "📅": "data:image/png;base64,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",
    "🎭": "data:image/png;base64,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",
    "👤": "data:image/png;base64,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",
    "✏️": "data:image/png;base64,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",
    "✅": "data:image/png;base64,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",
    "🔄": "data:image/png;base64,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",
    "👇": "data:image/png;base64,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",
    "⏳": "data:image/png;base64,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",
    "💬": "data:image/png;base64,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",
    "📄": "data:image/png;base64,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",
    "🖋": "data:image/png;base64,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",
    "✔️": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAFEklEQVR42s2YX0hbVxzHv+fGaI0PmtKo9V+0BpuuttjSBxOjxiSNVmJQiMJwD4MxGM3L2MsKg44xGCtjDyvbYCCdDw7mg9im00RjTFCpxD61D8WWGG0bSoJppGIMNeacPVkW701MWmc8kJd7zu/yyff+/p0fYYzhuC5CCPKOA8jr16+7otHoR5TSgvz8/FBFRcWdvb2cAvp8vh+9Xu/XPp8P6+vroJSisLAQVqtVfubMmW9zCuhyuZjNZkMoFEI0GkU8HgelFEVFRdjZ2SnLqYJPnjz5c2RkBKFQCJRS/DcO5HI5lErlFzkFdLlcnwaDQVBK3z1jjCEvLw/t7e1JZ7mjhvP7/d95vV7szx6MMdTU1EClUn2SU8DZ2dmbkUgkCZAxBrFYDK1Wi/Ly8r9yBhgMBgcXFxcF1Tt9+jQ0Go11v82RAi4sLIzsBcZ+39NoNKiqqvo9Z4DhcNjkcrmQSCR46pWVlaGtre0HIbsjA5ybm7sfCASS1AMAkUgEtVqN+vr6b3IK6Ha7sbu7m/SMUoqTJ09Cq9X+ksruSADtdjt7/vx5SvUaGhq+zCmg0+nEzs6OoHp6vX4onS13BJ+W+Xw+XmoRiUS4cuUKzp0793lOAR0Oh6B6UqkURqPx74PsebX46dOnv66srFg3NzdBCEF1dTXUajV5H7iZmRm2vLwsqF5zczMaGxs/zhjw0aNHttnZ2R6/3483b94gHo+DEAKJRAKJRDLZ1NTUnS3g9PQ03r59y8t7paWlMBqNQ5m8Iw8AlpaW2PDwMILBIGKxWNI/jkQisNvt15qamrKtuYLqcRyXke8l+eDCwgLW1tawvb39rj/b+wHAw4cPsbS0lNXlZWJiQtD3ZDIZOjs7/8j0PRwAKJVKcJxwvDDGsL29jYmJiYzhJicneZHLGINIJIJGo0lqSDMCVKlUHQqFIu3Bx48fY25u7kAVI5GIYWpqiqfenu/p9fpb2XwJDgCkUqnHZDJBLBanVDEWi+Hu3bvY2NjQHtCxOP1+v6B6ra2tUCgUN7IGBACDwUAuXrwIQkhKSJ/PB6fT6U6nntPpxO7uLg+wsrISBoPhZraZIMnxenp6UFRUlBIyHo/D4XDgxYsXXwntezwe5+rqKq/fE4vFMBqNqKur+/6DAJubm0lLS0vKw5RSBINBjI+P/7x/LxAIXLfb7YL9Xn19PTo6Oizvk+x5oWs2m2+Vl5enVDGRSGB+fp6XdhwOx2+vXr1KUo9SihMnTqCrqwulpaVjhwKoUChudHd3g+O4lJBbW1sYHR1FOBw27ZVHt9vNU48QgsbGRqjV6o73reWCyU+n0/U0NDSkNGKM4dmzZ7DZbPcB4N69e9aNjY2kwKCUoqSkBGazGVKp1HOogKdOnfpnYGDgwICZmZnB7du3mdfrFbwI6XQ6qFQqgg9YKdsttVpNdDpdWhUjkQg8Hg+2trZ4Nffs2bMwmUzWD23X0vaDfX19n50/fz5tboxGo7xILykpgcViEbxGHipgRUXFncHBQchkspSQ++EKCwthsVig0WgIDmEd2FFfvnyZ9Pf3QyKRpFVyb3TW29uLgYGBQ4HLeLplNptJLBZjY2Nj2NzcfBcQjDEQQiAWi1FbWwu9Xg+tVnv1UMfA2cyop6am2IMHD/Dy5UvE43EUFBRAJpPhwoULuHTp0lCmTWg2M2qS7RA9EAhcX19f700kElfz8/PHi4uLF+Vy+U/4n4bo5LhP+Tkc8/Uvvch9xVclkTcAAAAASUVORK5CYII=",
    "❌": "data:image/png;base64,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",
    "🔥": "data:image/png;base64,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",
    "☑️": "data:image/png;base64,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",
    "📝": "data:image/png;base64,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"
};

  function em(char) {
    const uri = APPLE_EMOJI_PNG[char] || APPLE_EMOJI_PNG[char + '\uFE0F'] || APPLE_EMOJI_PNG[char.replace(/\uFE0F/g, '')];
    if (uri) {
      return `<span class="ios-em" aria-hidden="true"><img src="${uri}" alt="${char}"></span>`;
    }
    return char;
  }

  /* ===========================================================
     2. PURE JS SCANNABLE QR CODE GENERATOR (ISO 18004, Level H)
     =========================================================== */
  const QRGen = (() => {
    const GF_EXP = new Uint8Array(512);
    const GF_LOG = new Uint8Array(256);
    {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        GF_EXP[i] = x;
        GF_LOG[x] = i;
        x <<= 1;
        if (x & 0x100) x ^= 0x11d;
      }
      for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
    }
    function gfMul(a, b) {
      return (a === 0 || b === 0) ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
    }
    function rsGeneratorPoly(deg) {
      let poly = [1];
      for (let i = 0; i < deg; i++) {
        const next = new Array(poly.length + 1).fill(0);
        const factor = GF_EXP[i];
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], factor);
        }
        poly = next;
      }
      return poly;
    }
    function rsEncode(data, ecCount) {
      const gen = rsGeneratorPoly(ecCount);
      const res = new Uint8Array(data.length + ecCount);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const coef = res[i];
        if (coef !== 0) {
          for (let j = 0; j < gen.length; j++) {
            res[i + j] ^= gfMul(gen[j], coef);
          }
        }
      }
      return res.slice(data.length);
    }

    // [version, eccLevelChar, totalDataCW, blocks: [[count, dataCW, ecCW]...], alignPos[]]
    // ECC Level H (30% recovery) for clean logo cutout, fallback M for extra-long URLs
    const SPECS = [
      { ver: 2, ecc: 'H', bits: 0b10, dataCW: 16, blocks: [[1, 16, 28]], align: [6, 18] },
      { ver: 3, ecc: 'H', bits: 0b10, dataCW: 26, blocks: [[2, 13, 22]], align: [6, 22] },
      { ver: 4, ecc: 'H', bits: 0b10, dataCW: 36, blocks: [[4, 9, 16]],  align: [6, 26] },
      { ver: 5, ecc: 'H', bits: 0b10, dataCW: 46, blocks: [[2, 11, 22], [2, 12, 22]], align: [6, 30] },
      { ver: 6, ecc: 'H', bits: 0b10, dataCW: 60, blocks: [[4, 15, 28]], align: [6, 34] },
      { ver: 6, ecc: 'M', bits: 0b00, dataCW: 108, blocks: [[4, 27, 16]], align: [6, 34] }
    ];

    function makeQR(text) {
      const bytes = new TextEncoder().encode(text || 'https://t.me/dzhub_bot');
      let spec = SPECS.find(s => (2 + bytes.length) <= s.dataCW);
      if (!spec) spec = SPECS[SPECS.length - 1];
      const maxBytes = spec.dataCW - 2;
      const payload = bytes.slice(0, maxBytes);

      const bitBuf = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bitBuf.push((val >> i) & 1);
      };
      pushBits(0b0100, 4); // Byte mode
      pushBits(payload.length, 8);
      for (const b of payload) pushBits(b, 8);
      for (let i = 0; i < 4 && bitBuf.length < spec.dataCW * 8; i++) bitBuf.push(0);
      while (bitBuf.length % 8 !== 0) bitBuf.push(0);
      let padByte = 0xEC;
      while (bitBuf.length < spec.dataCW * 8) {
        pushBits(padByte, 8);
        padByte = padByte === 0xEC ? 0x11 : 0xEC;
      }

      const dataBytes = new Uint8Array(spec.dataCW);
      for (let i = 0; i < spec.dataCW; i++) {
        let v = 0;
        for (let b = 0; b < 8; b++) v = (v << 1) | bitBuf[i * 8 + b];
        dataBytes[i] = v;
      }

      // Split into RS blocks & interleave
      const dataBlocks = [];
      const ecBlocks = [];
      let offset = 0;
      for (const [cnt, dcw, eccw] of spec.blocks) {
        for (let k = 0; k < cnt; k++) {
          const blk = dataBytes.slice(offset, offset + dcw);
          offset += dcw;
          dataBlocks.push(blk);
          ecBlocks.push(rsEncode(blk, eccw));
        }
      }

      const finalBits = [];
      const maxD = Math.max(...dataBlocks.map(b => b.length));
      for (let i = 0; i < maxD; i++) {
        for (const blk of dataBlocks) if (i < blk.length) {
          for (let b = 7; b >= 0; b--) finalBits.push((blk[i] >> b) & 1);
        }
      }
      const maxE = Math.max(...ecBlocks.map(b => b.length));
      for (let i = 0; i < maxE; i++) {
        for (const blk of ecBlocks) if (i < blk.length) {
          for (let b = 7; b >= 0; b--) finalBits.push((blk[i] >> b) & 1);
        }
      }

      const size = spec.ver * 4 + 17;
      const grid = Array.from({ length: size }, () => new Int8Array(size));
      const func = Array.from({ length: size }, () => new Uint8Array(size));

      const setFunc = (r, c, val) => {
        if (r >= 0 && r < size && c >= 0 && c < size) {
          grid[r][c] = val ? 1 : 0;
          func[r][c] = 1;
        }
      };

      const drawFinder = (r0, c0) => {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const rr = r0 + dr, cc = c0 + dc;
            if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
            const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
            const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
            const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
            setFunc(rr, cc, inOuter && (onBorder || inCenter) ? 1 : 0);
          }
        }
      };

      drawFinder(0, 0);
      drawFinder(0, size - 7);
      drawFinder(size - 7, 0);

      // Alignment patterns
      for (const r of spec.align) {
        for (const c of spec.align) {
          if ((r < 9 && c < 9) || (r < 9 && c > size - 9) || (r > size - 9 && c < 9)) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const v = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
              setFunc(r + dr, c + dc, v ? 1 : 0);
            }
          }
        }
      }

      // Timing patterns
      for (let i = 8; i < size - 8; i++) {
        if (!func[6][i]) setFunc(6, i, i % 2 === 0 ? 1 : 0);
        if (!func[i][6]) setFunc(i, 6, i % 2 === 0 ? 1 : 0);
      }

      // Dark module & reserve format info
      setFunc(size - 8, 8, 1);
      for (let i = 0; i < 9; i++) {
        if (!func[8][i]) func[8][i] = 1;
        if (!func[i][8]) func[i][8] = 1;
      }
      for (let i = 0; i < 8; i++) {
        if (!func[8][size - 1 - i]) func[8][size - 1 - i] = 1;
        if (!func[size - 1 - i][8]) func[size - 1 - i][8] = 1;
      }

      // Place data bits zigzag
      let bitIdx = 0;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        const upward = ((size - 1 - right) >> 1) % 2 === 0;
        for (let vert = 0; vert < size; vert++) {
          const r = upward ? size - 1 - vert : vert;
          for (let j = 0; j < 2; j++) {
            const c = right - j;
            if (!func[r][c]) {
              grid[r][c] = bitIdx < finalBits.length ? finalBits[bitIdx++] : 0;
            }
          }
        }
      }

      // Choose best mask (0..7)
      const maskFn = [
        (r, c) => (r + c) % 2 === 0,
        (r, c) => r % 2 === 0,
        (r, c) => c % 3 === 0,
        (r, c) => (r + c) % 3 === 0,
        (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
        (r, c) => ((r * c) % 2 + (r * c) % 3) === 0,
        (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
        (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
      ];

      function formatBits(eccBits, maskIdx) {
        const data = (eccBits << 3) | maskIdx;
        let rem = data << 10;
        for (let i = 14; i >= 10; i--) {
          if ((rem >> i) & 1) rem ^= 0x537 << (i - 10);
        }
        return ((data << 10) | rem) ^ 0x5412;
      }

      function applyMaskAndFormat(maskIdx) {
        const m = grid.map(row => Int8Array.from(row));
        const fn = maskFn[maskIdx];
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (!func[r][c] && fn(r, c)) m[r][c] ^= 1;
          }
        }
        const f = formatBits(spec.bits, maskIdx);
        for (let i = 0; i < 6; i++) m[8][i] = (f >> (14 - i)) & 1;
        m[8][7] = (f >> 8) & 1;
        m[8][8] = (f >> 7) & 1;
        m[7][8] = (f >> 6) & 1;
        for (let i = 9; i < 15; i++) m[14 - i][8] = (f >> (14 - i)) & 1;
        for (let i = 0; i < 8; i++) m[8][size - 1 - i] = (f >> i) & 1;
        for (let i = 0; i < 7; i++) m[size - 1 - i][8] = (f >> (14 - i)) & 1;
        return m;
      }

      function penalty(m) {
        let p = 0;
        for (let r = 0; r < size; r++) {
          let run = 1;
          for (let c = 1; c < size; c++) {
            if (m[r][c] === m[r][c - 1]) run++;
            else { if (run >= 5) p += run - 2; run = 1; }
          }
          if (run >= 5) p += run - 2;
        }
        for (let c = 0; c < size; c++) {
          let run = 1;
          for (let r = 1; r < size; r++) {
            if (m[r][c] === m[r - 1][c]) run++;
            else { if (run >= 5) p += run - 2; run = 1; }
          }
          if (run >= 5) p += run - 2;
        }
        for (let r = 0; r < size - 1; r++) {
          for (let c = 0; c < size - 1; c++) {
            const sum = m[r][c] + m[r][c+1] + m[r+1][c] + m[r+1][c+1];
            if (sum === 0 || sum === 4) p += 3;
          }
        }
        return p;
      }

      let bestMatrix = null, bestScore = Infinity;
      for (let mask = 0; mask < 8; mask++) {
        const cand = applyMaskAndFormat(mask);
        const sc = penalty(cand);
        if (sc < bestScore) { bestScore = sc; bestMatrix = cand; }
      }
      return { size, matrix: bestMatrix };
    }

    function renderTelegramSVG(url) {
      const { size, matrix } = makeQR(url);
      const center = size / 2;
      const clearRadius = size * 0.135; // clean circular center for ДЗ Хаб book icon

      const isFinder = (r, c) =>
        (r < 7 && c < 7) ||
        (r < 7 && c >= size - 7) ||
        (r >= size - 7 && c < 7);

      let paths = '';
      // Rounded finder patterns (Telegram style like qr.JPG)
      const finderOrigins = [[0, 0], [0, size - 7], [size - 7, 0]];
      for (const [r0, c0] of finderOrigins) {
        paths += `<rect x="${c0 + 0.45}" y="${r0 + 0.45}" width="6.1" height="6.1" rx="1.65" fill="none" stroke="#0b0d12" stroke-width="0.95"/>`;
        paths += `<rect x="${c0 + 1.95}" y="${r0 + 1.95}" width="3.1" height="3.1" rx="0.85" fill="#0b0d12"/>`;
      }

      // Data & alignment modules with smooth rounded corners + horizontal/vertical connections
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (isFinder(r, c) || !matrix[r][c]) continue;
          const dist = Math.hypot(c + 0.5 - center, r + 0.5 - center);
          if (dist < clearRadius) continue;
          const up = r > 0 && !isFinder(r - 1, c) && matrix[r - 1][c] === 1 && Math.hypot(c + 0.5 - center, r - 0.5 - center) >= clearRadius;
          const dn = r < size - 1 && !isFinder(r + 1, c) && matrix[r + 1][c] === 1 && Math.hypot(c + 0.5 - center, r + 1.5 - center) >= clearRadius;
          const lf = c > 0 && !isFinder(r, c - 1) && matrix[r][c - 1] === 1 && Math.hypot(c - 0.5 - center, r + 0.5 - center) >= clearRadius;
          const rt = c < size - 1 && !isFinder(r, c + 1) && matrix[r][c + 1] === 1 && Math.hypot(c + 1.5 - center, r + 0.5 - center) >= clearRadius;

          if (!up && !dn && !lf && !rt) {
            paths += `<circle cx="${c + 0.5}" cy="${r + 0.5}" r="0.44" fill="#0b0d12"/>`;
          } else {
            paths += `<rect x="${c + 0.06}" y="${r + 0.06}" width="0.88" height="0.88" rx="0.34" fill="#0b0d12"/>`;
            if (rt) paths += `<rect x="${c + 0.5}" y="${r + 0.06}" width="0.55" height="0.88" fill="#0b0d12"/>`;
            if (dn) paths += `<rect x="${c + 0.06}" y="${r + 0.5}" width="0.88" height="0.55" fill="#0b0d12"/>`;
          }
        }
      }
      return `<svg class="qr-code-svg" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">${paths}</svg>`;
    }

    return { renderTelegramSVG };
  })();

  /* ===========================================================
     3. DEFAULT STATE & LOCALSTORAGE PERSISTENCE
     =========================================================== */
  const STORAGE_KEY = 'dzhub_ios_telegram_studio_v1';

  const TG_COLORS = [
    '#bd584e', // Telegram Red (1.PNG)
    '#d06b29', // Orange
    '#8e5ed4', // Purple
    '#459f47', // Green
    '#2a97b6', // Cyan
    '#3578cc', // Blue
    '#c84b85'  // Pink
  ];

  const ALL_SCHEDULE_SUBJECTS = [
    'Алгебра', 'Английский язык', 'Биология', 'География',
    'Геометрия', 'Информатика', 'История', 'Литература',
    'Окружающий мир', 'Труд', 'Физика', 'Физкультура', 'Химия'
  ];

  function createDefaultState() {
    return {
      theme: 'light',
      statusBarTime: '17:52',
      msgBaseTime: '17:50',
      autoTimeIncrement: true,
      batteryPercent: 13,
      batteryCharging: true,
      signalBars: 3,
      wifiBars: 3,

      groupName: 'Группа класса',
      groupSubtitle: '3 участника',
      groupAvatarMode: 'initials', // 'initials' | 'image'
      groupAvatarInitials: 'Г',
      groupAvatarColor: '#77c763',
      groupAvatarImage: '',

      botName: 'ДЗ Хаб',
      botSubtitle: 'бот',
      botUsername: 'dzhub_bot',
      botQrUrl: 'https://t.me/dzhub_bot',
      botQrCaption: '@DZHUB_BOT',
      botAvatarMode: 'logo', // 'logo' | 'image'
      botAvatarImage: '',

      diaryName: '10Б Движуха',
      todayDate: 'Воскресенье, 13.12.2026',
      tomorrowDate: 'Понедельник, 14.12.2026',
      userRole: 'Владелец',
      hwAuthor: '@NFT_2003',

      participants: [
        {
          id: 'p_smoofy',
          name: 'Smoofy сплю @RUBUP',
          color: '#bd584e',
          role: '',
          avatarMode: 'image',
          avatarImage: SMOOFY_DATA_URI
        },
        {
          id: 'p_max',
          name: 'Макс',
          color: '#3578cc',
          role: 'староста',
          avatarMode: 'initials',
          avatarImage: ''
        },
        {
          id: 'p_anya',
          name: 'Аня',
          color: '#8e5ed4',
          role: '',
          avatarMode: 'initials',
          avatarImage: ''
        }
      ],

      classMessages: [
        {
          id: 'm1',
          authorId: 'p_smoofy',
          text: 'Че задали на завтра?',
          time: '17:50',
          animateTyping: false,
          tapBotLink: false
        },
        {
          id: 'm2',
          authorId: 'me',
          text: 'Не знаю',
          time: '',
          animateTyping: true,
          tapBotLink: false
        },
        {
          id: 'm3',
          authorId: 'me',
          text: 'Дз на завтра можно посмотреть в боте @dzhub_bot',
          time: '',
          animateTyping: true,
          tapBotLink: true
        }
      ],

      newHwSubject: 'Литература',
      newHwText: 'Война и мир наизусть',
      newHwImportant: false,

      subjects: [
        { id: 's1', name: 'Алгебра', text: 'Параграф 12', important: false },
        { id: 's2', name: 'Информатика', text: '', important: false },
        { id: 's3', name: 'Биология', text: 'Контрольная по папоротникам', important: true },
        { id: 's4', name: 'Литература', text: '', important: false },
        { id: 's5', name: 'Английский язык', text: '', important: false }
      ],
      markDoneSubject: 'Алгебра',

      pushAuthorId: 'p_smoofy',
      pushText: 'спасибо, что написал дз',

      studio: {
        delayMs: 1300,
        typeSpeedMs: 38,
        pushDurMs: 2300,
        scale: 100,
        showBezel: true,
        showTapRing: true,
        activeTab: 'phone'
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      return {
        ...def,
        ...parsed,
        studio: { ...def.studio, ...(parsed.studio || {}) }
      };
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('localStorage save failed', e);
    }
  }

  /* ===========================================================
     4. TIME MATH HELPERS
     =========================================================== */
  function addMinutesToTimeStr(baseStr, deltaMins) {
    const m = /^(\d{1,2}):(\d{2})$/.exec((baseStr || '17:52').trim());
    if (!m) return baseStr || '17:52';
    let total = parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + deltaMins;
    total = ((total % 1440) + 1440) % 1440;
    const hh = String(Math.floor(total / 60)).padStart(2, '0');
    const mm = String(total % 60).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function formatTimeForOffset(baseTime, offset) {
    return state.autoTimeIncrement ? addMinutesToTimeStr(baseTime, offset) : baseTime;
  }

  /* ===========================================================
     5. SCENARIO STEPS ENGINE (DYNAMIC FROM USER CONFIG)
     =========================================================== */
  function buildScenarioSteps() {
    const steps = [];
    const botMention = '@' + (state.botUsername || 'dzhub_bot').replace(/^@/, '');

    // Stage 1: Group chat steps built dynamically from state.classMessages
    steps.push({
      id: 's1_start',
      stage: 1,
      stageLabel: 'Этап 1 — Чат класса',
      title: 'Чистый экран группы',
      type: 'group_init'
    });

    state.classMessages.forEach((msg, idx) => {
      const authorName = msg.authorId === 'me'
        ? 'Я'
        : ((state.participants.find(p => p.id === msg.authorId) || {}).name || 'Одноклассник');
      const shortTxt = msg.text.length > 26 ? msg.text.slice(0, 25) + '…' : msg.text;

      if (msg.authorId === 'me' && msg.animateTyping) {
        steps.push({
          id: `s1_type_${idx}`,
          stage: 1,
          stageLabel: 'Этап 1 — Чат класса',
          title: `Набор: «${shortTxt}»`,
          type: 'group_type',
          msgIndex: idx
        });
      }
      steps.push({
        id: `s1_msg_${idx}`,
        stage: 1,
        stageLabel: 'Этап 1 — Чат класса',
        title: `${msg.authorId === 'me' ? 'От меня' : authorName.split(' ')[0]}: «${shortTxt}»`,
        type: 'group_msg',
        msgIndex: idx
      });
      if (msg.tapBotLink || (msg.text && msg.text.toLowerCase().includes(botMention.toLowerCase()) && idx === state.classMessages.length - 1)) {
        if (msg.tapBotLink) {
          steps.push({
            id: `s1_tap_${idx}`,
            stage: 1,
            stageLabel: 'Этап 1 — Чат класса',
            title: `Тап по ${botMention}`,
            type: 'group_tap_link',
            msgIndex: idx
          });
        }
      }
    });

    // Stage 2: Bot Main Menu
    steps.push({
      id: 's2_menu',
      stage: 2,
      stageLabel: 'Этап 2 — Главное меню бота',
      title: `Переход в «${state.botName}» (сводка)`,
      type: 'bot_menu_init'
    });

    // Stage 3: Write Homework flow
    steps.push({
      id: 's3_subjects',
      stage: 3,
      stageLabel: 'Этап 3 — Запись ДЗ',
      title: 'Тап «Записать ДЗ» → Сетка предметов',
      type: 'bot_pick_subject',
      tapSelector: '[data-action="write-hw"]'
    });
    steps.push({
      id: 's3_prompt',
      stage: 3,
      stageLabel: 'Этап 3 — Запись ДЗ',
      title: `Тап «${state.newHwSubject}» → Инструкция`,
      type: 'bot_subject_prompt',
      tapSelector: `[data-subject="${CSS.escape(state.newHwSubject)}"]`
    });
    steps.push({
      id: 's3_type_hw',
      stage: 3,
      stageLabel: 'Этап 3 — Запись ДЗ',
      title: `Набор ДЗ: «${state.newHwText}»`,
      type: 'bot_type_hw'
    });
    steps.push({
      id: 's3_send_hw',
      stage: 3,
      stageLabel: 'Этап 3 — Запись ДЗ',
      title: 'Отправка ДЗ в чат бота',
      type: 'bot_send_hw'
    });
    steps.push({
      id: 's3_saved',
      stage: 3,
      stageLabel: 'Этап 3 — Запись ДЗ',
      title: 'Ответ бота «Сохранено!»',
      type: 'bot_saved'
    });

    // Stage 4: Push Notification
    steps.push({
      id: 's4_push',
      stage: 4,
      stageLabel: 'Этап 4 — Push-уведомление',
      title: 'Push от одноклассника (выезд/скрытие)',
      type: 'push_notify'
    });

    // Stage 5: Homework list & mark done
    steps.push({
      id: 's5_list',
      stage: 5,
      stageLabel: 'Этап 5 — Список ДЗ и отметка',
      title: 'Тап «Посмотреть ДЗ» → Список ДЗ',
      type: 'bot_view_hw',
      tapSelector: '[data-action="view-hw"]'
    });
    steps.push({
      id: 's5_mark_screen',
      stage: 5,
      stageLabel: 'Этап 5 — Список ДЗ и отметка',
      title: 'Тап «Отметить ДЗ» → Выбор готовых',
      type: 'bot_mark_screen',
      tapSelector: '[data-action="mark-hw"]'
    });
    const markTarget = getMarkTargetSubject();
    steps.push({
      id: 's5_mark_toggle',
      stage: 5,
      stageLabel: 'Этап 5 — Список ДЗ и отметка',
      title: `Тап «${markTarget}» → Зелёная ✅`,
      type: 'bot_mark_toggle',
      tapSelector: `[data-mark-subject="${CSS.escape(markTarget)}"]`
    });
    steps.push({
      id: 's5_back_list',
      stage: 5,
      stageLabel: 'Этап 5 — Список ДЗ и отметка',
      title: 'Тап «Назад к списку ДЗ» (с ✅)',
      type: 'bot_back_list',
      tapSelector: '[data-action="back-to-list"]'
    });

    // Stage 6: Updated Main Menu
    steps.push({
      id: 's6_updated_menu',
      stage: 6,
      stageLabel: 'Этап 6 — Обновлённое меню',
      title: 'Тап «В главное меню» (сводка 3 / 1 / 2)',
      type: 'bot_updated_menu',
      tapSelector: '[data-action="main-menu"]'
    });

    // Stage 7: Final QR Screen
    steps.push({
      id: 's7_qr',
      stage: 7,
      stageLabel: 'Этап 7 — Финальный QR-экран',
      title: `QR-карта ${state.botQrCaption || '@DZHUB_BOT'}`,
      type: 'final_qr'
    });

    return steps;
  }

  function getMarkTargetSubject() {
    const withText = state.subjects.filter(s => s.text && s.text.trim());
    if (withText.some(s => s.name === state.markDoneSubject)) return state.markDoneSubject;
    return withText.length ? withText[0].name : (state.newHwSubject || 'Алгебра');
  }

  /* ===========================================================
     6. RUNTIME PLAYBACK STATE
     =========================================================== */
  let currentStepIdx = 0;
  let liveExtrasGroup = []; // live-injected unplanned messages
  let liveExtrasBot = [];
  let isAutoplay = false;
  let autoplayTimer = null;
  let typingInterval = null;
  let pushHideTimer = null;
  let transitionLockTimer = null;

  /* ===========================================================
     7. DOM REFERENCES
     =========================================================== */
  const $ = id => document.getElementById(id);
  const iphoneScreen = $('iphoneScreen');
  const iphoneBezel = $('iphoneBezel');
  const phoneScaleWrap = $('phoneScaleWrap');
  const studioShell = $('studioShell');
  const tgDoodleLayer = $('tgDoodleLayer');

  const viewGroupChat = $('viewGroupChat');
  const viewBotChat = $('viewBotChat');
  const groupScroll = $('groupScroll');
  const botScroll = $('botScroll');
  const groupMessages = $('groupMessages');
  const botMessages = $('botMessages');
  const groupDatePillWrap = $('groupDatePillWrap');

  const uiStatusTime = $('uiStatusTime');
  const uiSignalSvg = $('uiSignalSvg');
  const uiWifiSvg = $('uiWifiSvg');
  const uiBatteryFill = $('uiBatteryFill');
  const uiBatteryText = $('uiBatteryText');
  const uiHeaderName = $('uiHeaderName');
  const uiHeaderSub = $('uiHeaderSub');
  const uiHeaderAvatar = $('uiHeaderAvatar');
  const uiBackBtn = $('uiBackBtn');

  const uiMenuPill = $('uiMenuPill');
  const uiLeftTools = $('uiLeftTools');
  const uiAiIcon = $('uiAiIcon');
  const uiInputPill = $('uiInputPill');
  const uiInputText = $('uiInputText');
  const uiExpandIcon = $('uiExpandIcon');
  const uiStickerIcon = $('uiStickerIcon');
  const uiSmileyIcon = $('uiSmileyIcon');
  const uiSendPill = $('uiSendPill');
  const uiMicIcon = $('uiMicIcon');
  const uiSendIcon = $('uiSendIcon');

  const iosPushBanner = $('iosPushBanner');
  const uiPushAvatar = $('uiPushAvatar');
  const uiPushTitle = $('uiPushTitle');
  const uiPushBody = $('uiPushBody');

  const qrOverlay = $('qrOverlay');
  const qrSvgWrap = $('qrSvgWrap');
  const qrCenterLogo = $('qrCenterLogo');
  const uiQrCaption = $('uiQrCaption');
  const iosTouchRing = $('iosTouchRing');

  /* ===========================================================
     8. RENDER HELPERS FOR PHONE UI
     =========================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getParticipant(id) {
    return state.participants.find(p => p.id === id) || state.participants[0] || {
      id: 'p_default', name: 'Участник', color: '#bd584e', role: '', avatarMode: 'initials', avatarImage: ''
    };
  }

  function getInitials(name) {
    const clean = (name || '?').replace(/@\S+/g, '').trim();
    const words = clean.split(/\s+/).filter(Boolean);
    if (!words.length) return '?';
    if (words.length === 1) return words[0][0].toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function renderAvatarHtml(person) {
    if (person.avatarMode === 'image' && person.avatarImage) {
      return `<img src="${person.avatarImage}" alt="">`;
    }
    const initials = getInitials(person.name);
    return `<span>${escapeHtml(initials)}</span>`;
  }

  function avatarBgStyle(person) {
    if (person.avatarMode === 'image' && person.avatarImage) return 'background: #ffffff;';
    const col = person.color || '#3578cc';
    return `background: linear-gradient(180deg, ${col}dd 0%, ${col} 100%);`;
  }

  function replaceAppleEmojis(escapedHtml) {
    let out = escapedHtml;
    for (const key of Object.keys(APPLE_EMOJI_PNG)) {
      const base = key.replace(/\uFE0F/g, '');
      const re = new RegExp(base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\uFE0F?', 'g');
      out = out.replace(re, () => em(key));
    }
    return out;
  }

  function formatMentions(text, tapped = false) {
    const html = escapeHtml(text).replace(/(@[A-Za-z0-9_]+)/g, (m) => {
      return `<span class="tg-link${tapped ? ' tapped' : ''}" data-mention="${m}">${m}</span>`;
    });
    return replaceAppleEmojis(html);
  }

  function checkmarkSvg(isDouble) {
    if (isDouble) {
      return `<svg width="16" height="10" viewBox="0 0 18 11" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 6l3 3.2L11 2"/><path d="M6.5 6l3 3.2L16 2"/></svg>`;
    }
    return `<svg width="12" height="10" viewBox="0 0 13 11" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 6l3.2 3.2L11.5 2"/></svg>`;
  }

  function renderStatusBar(timeOffset) {
    const isDark = state.theme === 'dark';
    iphoneScreen.classList.toggle('theme-dark', isDark);
    const maskUri = buildDoodleSvgDataUri();
    if (tgDoodleLayer.style.maskImage !== maskUri) {
      tgDoodleLayer.style.webkitMaskImage = maskUri;
      tgDoodleLayer.style.maskImage = maskUri;
    }

    uiStatusTime.textContent = formatTimeForOffset(state.statusBarTime, timeOffset);

    // Signal bars (0..4)
    const sb = Number(state.signalBars);
    let sigHtml = '';
    const heights = [4, 6, 8.5, 11];
    for (let i = 0; i < 4; i++) {
      const op = i < sb ? '1' : '0.26';
      sigHtml += `<rect x="${i * 4.3 + 0.5}" y="${11.5 - heights[i]}" width="2.8" height="${heights[i]}" rx="0.9" opacity="${op}"/>`;
    }
    uiSignalSvg.innerHTML = sigHtml;

    // Wi-Fi arcs (0..3)
    const wb = Number(state.wifiBars);
    uiWifiSvg.innerHTML = `
      <circle cx="8" cy="10.2" r="1.25" opacity="${wb >= 1 ? 1 : 0.25}"/>
      <path d="M5.2 7.9a4 4 0 0 1 5.6 0" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" opacity="${wb >= 1 ? 1 : 0.25}"/>
      <path d="M3 5.5a7 7 0 0 1 10 0" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" opacity="${wb >= 2 ? 1 : 0.25}"/>
      <path d="M1 3.1a10 10 0 0 1 14 0" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" opacity="${wb >= 3 ? 1 : 0.25}"/>
    `;

    // Battery
    const pct = Math.max(1, Math.min(100, Number(state.batteryPercent) || 13));
    uiBatteryFill.style.width = `${pct}%`;
    if (pct <= 20) {
      uiBatteryFill.style.background = '#ff3b30';
    } else if (state.batteryCharging) {
      uiBatteryFill.style.background = '#34c759';
    } else {
      uiBatteryFill.style.background = isDark ? '#ffffff' : '#1c1c1e';
    }
    const bolt = state.batteryCharging
      ? `<svg width="5.5" height="8" viewBox="0 0 10 14" fill="currentColor"><path d="M6.2 0L0 8h4.5L3.6 14 10 5.8H5.4L6.2 0z"/></svg>`
      : '';
    uiBatteryText.innerHTML = `<span>${pct}</span>${bolt}`;
  }

  function renderHeader(mode) {
    if (mode === 'group') {
      uiHeaderName.textContent = state.groupName || 'Группа класса';
      uiHeaderSub.textContent = state.groupSubtitle || '3 участника';
      if (state.groupAvatarMode === 'image' && state.groupAvatarImage) {
        uiHeaderAvatar.style.background = '#fff';
        uiHeaderAvatar.innerHTML = `<img src="${state.groupAvatarImage}" alt="">`;
      } else {
        const c = state.groupAvatarColor || '#77c763';
        uiHeaderAvatar.style.background = `linear-gradient(180deg, ${c}cc 0%, ${c} 100%)`;
        uiHeaderAvatar.innerHTML = `<span>${escapeHtml((state.groupAvatarInitials || 'Г').slice(0, 2))}</span>`;
      }
    } else {
      uiHeaderName.textContent = state.botName || 'ДЗ Хаб';
      uiHeaderSub.textContent = state.botSubtitle || 'бот';
      uiHeaderAvatar.style.background = '#ffffff';
      if (state.botAvatarMode === 'image' && state.botAvatarImage) {
        uiHeaderAvatar.innerHTML = `<img src="${state.botAvatarImage}" alt="">`;
      } else {
        uiHeaderAvatar.innerHTML = `<img src="${LOGO_DATA_URI}" alt="ДЗ Хаб">`;
      }
    }
  }

  function setComposerState({ inBot, text = '', isTyping = false }) {
    uiMenuPill.style.display = inBot ? 'flex' : 'none';
    const hasText = text.length > 0;
    const isMultiline = hasText && (text.includes('\n') || text.length > 22);

    uiInputPill.classList.toggle('multiline', isMultiline);
    uiLeftTools.classList.toggle('single', !isMultiline);
    uiAiIcon.style.display = isMultiline ? 'flex' : 'none';
    uiExpandIcon.style.display = isMultiline ? 'block' : 'none';

    if (hasText) {
      uiInputText.classList.remove('placeholder');
      uiInputText.innerHTML = `<span>${escapeHtml(text)}${isTyping ? '<span class="typing-caret"></span>' : ''}</span>`;
      uiStickerIcon.style.display = 'none';
      uiSmileyIcon.style.display = 'block';
      uiSendPill.classList.add('blue');
      uiMicIcon.style.display = 'none';
      uiSendIcon.style.display = 'block';
    } else {
      uiInputText.classList.add('placeholder');
      uiInputText.textContent = 'Сообщение';
      uiStickerIcon.style.display = 'block';
      uiSmileyIcon.style.display = 'none';
      uiSendPill.classList.remove('blue');
      uiMicIcon.style.display = 'block';
      uiSendIcon.style.display = 'none';
    }

    const composerEl = $('tgComposer');
    const scrollEl = inBot ? botScroll : groupScroll;
    if (composerEl && scrollEl) {
      const ch = composerEl.offsetHeight || 42;
      scrollEl.style.setProperty('--chat-scroll-bottom', `${ch + 48}px`);
    }
  }

  function renderGroupBubble({ authorId, text, time, isLastFromSender, tappedBotLink }) {
    const isMe = authorId === 'me';
    const row = document.createElement('div');
    row.className = `msg-row ${isMe ? 'out' : 'in'}`;

    if (!isMe) {
      const person = getParticipant(authorId);
      const av = document.createElement('div');
      av.className = `msg-avatar${isLastFromSender ? '' : ' ghost'}`;
      av.setAttribute('style', avatarBgStyle(person));
      av.innerHTML = renderAvatarHtml(person);
      row.appendChild(av);

      const b = document.createElement('div');
      b.className = `bubble in${isLastFromSender ? '' : ' no-tail'}`;
      const roleHtml = person.role && person.role.trim()
        ? `<span class="sender-role">${escapeHtml(person.role.trim())}</span>`
        : '';
      b.innerHTML = `
        ${isLastFromSender ? '<svg class="bubble-tail-in" viewBox="0 0 11 16"><path d="M11 0v16H0c3.8-.5 6.8-3.4 7.5-7.4L11 0z"/></svg>' : ''}
        <div class="sender-head">
          <span class="sender-name" style="color:${escapeHtml(person.color || '#bd584e')}">${escapeHtml(person.name)}</span>
          ${roleHtml}
        </div>
        <div class="msg-body">${formatMentions(text, tappedBotLink)}<span class="msg-meta">${escapeHtml(time)}</span></div>
      `;
      row.appendChild(b);
    } else {
      const b = document.createElement('div');
      b.className = `bubble out${isLastFromSender ? '' : ' no-tail'}`;
      b.innerHTML = `
        ${isLastFromSender ? '<svg class="bubble-tail-out" viewBox="0 0 11 16"><path d="M0 0v16h11c-3.8-.5-6.8-3.4-7.5-7.4L0 0z"/></svg>' : ''}
        <div class="msg-body">${formatMentions(text, tappedBotLink)}<span class="msg-meta"><span>${escapeHtml(time)}</span>${checkmarkSvg(false)}</span></div>
      `;
      row.appendChild(b);
    }
    return row;
  }

  /* ===========================================================
     9. BOT SCREENS CONTENT GENERATOR
     =========================================================== */
  function computeTomorrowHomeworkList(includeNewHw) {
    const list = state.subjects.map(s => ({
      name: s.name,
      text: s.text ? s.text.trim() : '',
      important: !!s.important
    }));
    if (includeNewHw && state.newHwSubject && state.newHwText.trim()) {
      const idx = list.findIndex(s => s.name.toLowerCase() === state.newHwSubject.toLowerCase());
      if (idx >= 0) {
        list[idx].text = state.newHwText.trim();
        if (state.newHwImportant) list[idx].important = true;
      } else {
        list.push({
          name: state.newHwSubject,
          text: state.newHwText.trim(),
          important: !!state.newHwImportant
        });
      }
    }
    return list;
  }

  function buildBotMenuHtml(includeNewHw, markedDoneSet, timeStr) {
    const hwList = computeTomorrowHomeworkList(includeNewHw);
    const assigned = hwList.filter(item => item.text.length > 0);
    const doneItems = assigned.filter(item => markedDoneSet.has(item.name));
    const pendingItems = assigned.filter(item => !markedDoneSet.has(item.name));
    const pendingNames = pendingItems.map(i => i.name).join(', ');

    return `
      <div class="bot-line">${em('🎓')} <strong>Дневник: ${escapeHtml(state.diaryName)}</strong></div>
      <div class="bot-line">${em('📅')} <strong>Сегодня:</strong> ${escapeHtml(state.todayDate)}</div>
      <div class="bot-line">${em('🎭')} <strong>Роль:</strong> ${escapeHtml(state.userRole)}</div>
      <div class="bot-spacer"></div>
      <div class="bot-line">${em('👤')} <strong>Твоя сводка на завтра:</strong></div>
      <div class="bot-bullet"><span class="bot-bullet-dot">•</span><span>${em('✏️')} Задано предметов: ${assigned.length}</span></div>
      <div class="bot-bullet"><span class="bot-bullet-dot">•</span><span>${em('✅')} Выполнено: ${doneItems.length}</span></div>
      <div class="bot-bullet"><span class="bot-bullet-dot">•</span><span>${em('🔄')} Ждет выполнения: ${pendingItems.length}${pendingItems.length ? ` (${escapeHtml(pendingNames)})` : ''}</span></div>
      <div class="bot-spacer"></div>
      <div class="bot-line">Выберите нужное действие ${em('👇')}<span class="msg-meta">${escapeHtml(timeStr)}</span></div>
    `;
  }

  function buildSubjectGridKeyboard() {
    const subjSet = new Set(ALL_SCHEDULE_SUBJECTS);
    state.subjects.forEach(s => { if (s.name.trim()) subjSet.add(s.name.trim()); });
    if (state.newHwSubject.trim()) subjSet.add(state.newHwSubject.trim());
    const sorted = Array.from(subjSet).sort((a, b) => a.localeCompare(b, 'ru'));

    const rows = [];
    for (let i = 0; i < sorted.length; i += 2) {
      if (i + 1 < sorted.length) {
        rows.push([
          { label: sorted[i], subject: sorted[i] },
          { label: sorted[i + 1], subject: sorted[i + 1] }
        ]);
      } else {
        rows.push([{ label: sorted[i], subject: sorted[i] }]);
      }
    }
    rows.push([{ label: 'Отмена', action: 'cancel-write' }]);
    return rows;
  }

  function buildHomeworkListHtml(includeNewHw, markedDoneSet, timeStr) {
    const hwList = computeTomorrowHomeworkList(includeNewHw);
    let itemsHtml = '';
    hwList.forEach((item, idx) => {
      const n = idx + 1;
      if (item.text) {
        const isDone = markedDoneSet.has(item.name);
        const statusEm = isDone ? em('✅') : (item.important ? em('🔥') : em('☑️'));
        itemsHtml += `
          <div class="bot-line" style="margin-top:${idx ? 13 : 0}px;">${n}. ${statusEm} <strong>${escapeHtml(item.name)}:</strong></div>
          <div class="bot-quote">
            <span class="bot-quote-mark" aria-hidden="true"><svg viewBox="0 0 14 11" width="10" height="8" fill="currentColor"><path d="M5.4 1.3C5.4 4.8 4.2 8.7 1.2 10.2L0.3 8.9C2.2 7.9 2.9 6.4 3.0 5.0H1.2C0.5 5.0 0 4.5 0 3.8V1.2C0 0.5 0.5 0 1.2 0H4.2C4.9 0 5.4 0.5 5.4 1.2V1.3ZM13.4 1.3C13.4 4.8 12.2 8.7 9.2 10.2L8.3 8.9C10.2 7.9 10.9 6.4 11.0 5.0H9.2C8.5 5.0 8 4.5 8 3.8V1.2C8 0.5 8.5 0 9.2 0H12.2C12.9 0 13.4 0.5 13.4 1.2V1.3Z"/></svg></span>
            ${replaceAppleEmojis(escapeHtml(item.text))} (от: <span class="tg-link">${escapeHtml(state.hwAuthor)}</span>)
          </div>
        `;
      } else {
        const isLastItem = idx === hwList.length - 1;
        itemsHtml += `
          <div class="bot-line" style="margin-top:${idx ? 13 : 0}px;">${n}. ${em('❌')} <strong>${escapeHtml(item.name)}:</strong></div>
          <div class="bot-line" style="margin-top:2px;margin-bottom:${isLastItem ? 0 : 4}px;">нет задания${isLastItem ? `<span class="msg-meta">${escapeHtml(timeStr)}</span>` : ''}</div>
        `;
      }
    });

    const hasTrailingMeta = hwList.length > 0 && !hwList[hwList.length - 1].text;
    return `
      <div class="bot-line">${em('🎓')} Домашнее задание</div>
      <div class="bot-line">${em('📅')} ${escapeHtml(state.tomorrowDate)} (Завтра)</div>
      <div class="bot-spacer"></div>
      ${itemsHtml}
      ${hasTrailingMeta ? '' : `<div class="msg-meta" style="margin-top:4px;">${escapeHtml(timeStr)}</div>`}
    `;
  }

  function createInlineKbEl(kbRows) {
    const kb = document.createElement('div');
    kb.className = 'inline-kb';
    kbRows.forEach(rowBtns => {
      const r = document.createElement('div');
      r.className = 'inline-kb-row';
      r.style.gridTemplateColumns = `repeat(${rowBtns.length}, minmax(0, 1fr))`;
      rowBtns.forEach(btn => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'inline-btn';
        if (btn.action) b.dataset.action = btn.action;
        if (btn.subject) b.dataset.subject = btn.subject;
        if (btn.markSubject) b.dataset.markSubject = btn.markSubject;
        const prefix = btn.prefixEmoji ? em(btn.prefixEmoji) : '';
        b.innerHTML = `${prefix}<span class="lbl">${replaceAppleEmojis(escapeHtml(btn.label))}</span>`;
        r.appendChild(b);
      });
      kb.appendChild(r);
    });
    return kb;
  }

  function renderBotBubbleWithKb(htmlContent, kbRows) {
    const wrap = document.createElement('div');
    wrap.className = 'msg-row bot';

    const bubble = document.createElement('div');
    bubble.className = 'bubble bot-bubble';
    bubble.innerHTML = `<svg class="bubble-tail-in" viewBox="0 0 11 16"><path d="M11 0v16H0c3.8-.5 6.8-3.4 7.5-7.4L11 0z"/></svg>${htmlContent}`;
    wrap.appendChild(bubble);

    if (kbRows && kbRows.length) {
      wrap.appendChild(createInlineKbEl(kbRows));
    }
    return wrap;
  }

  function updateBotBubbleInPlace(rowEl, htmlContent, kbRows) {
    const bubble = rowEl.querySelector('.bubble.bot-bubble');
    if (bubble) {
      bubble.innerHTML = `<svg class="bubble-tail-in" viewBox="0 0 11 16"><path d="M11 0v16H0c3.8-.5 6.8-3.4 7.5-7.4L11 0z"/></svg>${htmlContent}`;
    }
    const oldKb = rowEl.querySelector('.inline-kb');
    if (oldKb) oldKb.remove();
    if (kbRows && kbRows.length) {
      rowEl.appendChild(createInlineKbEl(kbRows));
    }
  }

  /* ===========================================================
     10. TOUCH RIPPLE & STEP TRANSITION ENGINE
     =========================================================== */
  function showTouchAtElement(el) {
    if (!state.studio.showTapRing || !el) return;
    const screenRect = iphoneScreen.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const scale = screenRect.width / 390;
    const x = (elRect.left + elRect.width / 2 - screenRect.left) / scale;
    const y = (elRect.top + elRect.height / 2 - screenRect.top) / scale;

    iosTouchRing.style.left = `${x}px`;
    iosTouchRing.style.top = `${y}px`;
    iosTouchRing.classList.remove('animate');
    void iosTouchRing.offsetWidth;
    iosTouchRing.classList.add('animate');
  }

  function showPushBanner(animateOut = true) {
    const sender = getParticipant(state.pushAuthorId);
    uiPushAvatar.setAttribute('style', avatarBgStyle(sender));
    uiPushAvatar.innerHTML = renderAvatarHtml(sender);
    uiPushTitle.innerHTML = replaceAppleEmojis(escapeHtml(sender.name));
    uiPushBody.innerHTML = replaceAppleEmojis(escapeHtml(state.pushText || 'спасибо, что написал дз'));

    iosPushBanner.classList.add('visible');
    clearTimeout(pushHideTimer);
    if (animateOut) {
      pushHideTimer = setTimeout(() => {
        iosPushBanner.classList.remove('visible');
      }, Number(state.studio.pushDurMs) || 2300);
    }
  }

  function hidePushBanner() {
    clearTimeout(pushHideTimer);
    iosPushBanner.classList.remove('visible');
  }

  let lastActiveView = '';

  function scrollChatToBottom(el, instant = false) {
    requestAnimationFrame(() => {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: instant ? 'auto' : 'smooth'
      });
    });
  }

  function clearTimers() {
    clearInterval(typingInterval);
    clearTimeout(transitionLockTimer);
  }

  function runTypingAnimation(fullText, onDone) {
    clearInterval(typingInterval);
    const speed = Number(state.studio.typeSpeedMs) || 38;
    let i = 0;
    const inBot = viewBotChat.classList.contains('hidden-right') === false;
    const activeScroll = inBot ? botScroll : groupScroll;
    setComposerState({ inBot, text: '', isTyping: true });
    activeScroll.scrollTop = activeScroll.scrollHeight;

    typingInterval = setInterval(() => {
      i++;
      setComposerState({ inBot, text: fullText.slice(0, i), isTyping: true });
      activeScroll.scrollTop = activeScroll.scrollHeight;
      if (i >= fullText.length) {
        clearInterval(typingInterval);
        setComposerState({ inBot, text: fullText, isTyping: false });
        activeScroll.scrollTop = activeScroll.scrollHeight;
        if (onDone) onDone();
      }
    }, speed);
  }

  function computeTimeOffsetForStep(steps, idx) {
    const step = steps[idx];
    if (!step) return 0;
    if (step.stage === 1) {
      if (step.type === 'group_init') return 0;
      const mi = step.msgIndex ?? 0;
      return mi > 0 ? 1 : 0;
    }
    if (step.stage === 2) return 2;
    if (step.stage === 3) {
      if (step.type === 'bot_saved') return 4;
      return 3;
    }
    if (step.stage === 4) return 5;
    if (step.stage === 5) return 5;
    if (step.stage === 6) return 6;
    return 6;
  }

  function autoMsgTime(statusOffset) {
    return state.autoTimeIncrement
      ? addMinutesToTimeStr(state.statusBarTime, statusOffset)
      : state.msgBaseTime;
  }

  function applyStep(idx, options = {}) {
    const { fromForward = false, instant = false } = options;
    const steps = buildScenarioSteps();
    idx = Math.max(0, Math.min(steps.length - 1, idx));
    const step = steps[idx];

    clearTimers();
    if (step.stage !== 4) hidePushBanner();

    // If stepping forward onto a step that taps an existing inline button, animate tap first!
    if (fromForward && !instant && step.tapSelector) {
      const targetBtn = iphoneScreen.querySelector(step.tapSelector);
      if (targetBtn) {
        targetBtn.classList.add('pressed');
        showTouchAtElement(targetBtn);
        currentStepIdx = idx;
        renderStepList(steps);
        transitionLockTimer = setTimeout(() => {
          commitStepState(steps, idx, { animateTyping: true, instant: false });
        }, 290);
        return;
      }
    }

    currentStepIdx = idx;
    commitStepState(steps, idx, { animateTyping: fromForward && !instant, instant });
  }

  function commitStepState(steps, idx, { animateTyping = false, instant = true } = {}) {
    const step = steps[idx];
    const timeOffset = computeTimeOffsetForStep(steps, idx);
    renderStatusBar(timeOffset);

    // Stage 7 QR Overlay
    if (step.type === 'final_qr') {
      renderHeader('bot');
      viewGroupChat.classList.add('hidden-left');
      viewBotChat.classList.remove('hidden-right');
      renderQrCard();
      qrOverlay.classList.add('visible');
      lastActiveView = 'qr';
      renderStepList(steps);
      return;
    } else {
      qrOverlay.classList.remove('visible');
    }

    // Stage 1: Group Chat
    if (step.stage === 1) {
      renderHeader('group');
      viewGroupChat.classList.remove('hidden-left');
      viewBotChat.classList.add('hidden-right');

      // Determine visible messages up to current step
      let visibleCount = 0;
      let typingText = null;
      let tappedMsgIdx = -1;

      if (step.type === 'group_init') {
        visibleCount = 0;
      } else if (step.type === 'group_type') {
        visibleCount = step.msgIndex;
        typingText = state.classMessages[step.msgIndex].text;
      } else if (step.type === 'group_msg') {
        visibleCount = step.msgIndex + 1;
      } else if (step.type === 'group_tap_link') {
        visibleCount = step.msgIndex + 1;
        tappedMsgIdx = step.msgIndex;
      }

      const msgs = state.classMessages.slice(0, visibleCount);
      groupDatePillWrap.style.display = (msgs.length > 0 || liveExtrasGroup.length > 0) ? 'flex' : 'none';

      const prevCount = lastActiveView === 'group' ? groupMessages.children.length : 0;
      const shouldAnimateNew = !instant && lastActiveView === 'group';
      groupMessages.innerHTML = '';
      const combined = [
        ...msgs.map((m, i) => ({ ...m, _origIdx: i })),
        ...liveExtrasGroup
      ];

      combined.forEach((m, i) => {
        const next = combined[i + 1];
        const isLastFromSender = !next || next.authorId !== m.authorId;
        const msgTime = m.time && m.time.trim()
          ? m.time.trim()
          : (m.authorId === 'me'
            ? autoMsgTime(1)
            : formatTimeForOffset(state.msgBaseTime, i > 0 ? Math.min(i, 2) : 0));

        const row = renderGroupBubble({
          authorId: m.authorId,
          text: m.text,
          time: msgTime,
          isLastFromSender,
          tappedBotLink: m._origIdx === tappedMsgIdx
        });
        if (!shouldAnimateNew || i < prevCount) {
          row.classList.add('no-anim');
        }
        groupMessages.appendChild(row);
      });

      if (typingText !== null) {
        if (animateTyping) {
          runTypingAnimation(typingText);
        } else {
          setComposerState({ inBot: false, text: typingText, isTyping: false });
        }
      } else {
        setComposerState({ inBot: false, text: '', isTyping: false });
      }

      if (step.type === 'group_tap_link') {
        requestAnimationFrame(() => {
          const linkEl = groupMessages.querySelector('.tg-link.tapped');
          if (linkEl) showTouchAtElement(linkEl);
        });
      }

      const wasGroup = lastActiveView === 'group';
      lastActiveView = 'group';
      scrollChatToBottom(groupScroll, instant || !wasGroup);
      renderStepList(steps);
      return;
    }

    // Stage 2–6: Bot Chat
    renderHeader('bot');
    viewGroupChat.classList.add('hidden-left');
    viewBotChat.classList.remove('hidden-right');

    const tMenu = autoMsgTime(2);
    const tUserHw = autoMsgTime(3);
    const tBotReply = autoMsgTime(3);
    const tUpdated = autoMsgTime(6);
    const markTarget = getMarkTargetSubject();

    const desiredSlots = [];

    if (step.type === 'bot_menu_init') {
      desiredSlots.push({
        slot: 'primary',
        kind: 'bot',
        key: 'menu',
        html: buildBotMenuHtml(false, new Set(), tMenu),
        kbRows: [
          [{ label: 'ДЗ', action: 'view-hw' }, { label: 'Записать ДЗ', action: 'write-hw' }],
          [{ label: 'Расписание', action: 'schedule' }, { label: 'Настройки', action: 'settings' }],
          [{ label: 'Сделать объявление', action: 'announce' }]
        ]
      });
      setComposerState({ inBot: true, text: '' });
    } else if (step.type === 'bot_pick_subject') {
      const html = `
        <div class="bot-line">${em('✏️')} <strong>Запись домашнего задания</strong></div>
        <div class="bot-spacer"></div>
        <div class="bot-line">Выберите предмет из расписания, по которому хотите записать задание:<span class="msg-meta">${escapeHtml(tMenu)}</span></div>
      `;
      desiredSlots.push({
        slot: 'primary',
        kind: 'bot',
        key: 'subjects',
        html,
        kbRows: buildSubjectGridKeyboard()
      });
      setComposerState({ inBot: true, text: '' });
    } else if (step.type === 'bot_subject_prompt' || step.type === 'bot_type_hw' || step.type === 'bot_send_hw' || step.type === 'bot_saved' || step.type === 'push_notify' || step.stage >= 5) {
      const promptHtml = `
        <div class="bot-line">${em('✏️')} <strong>Предмет:</strong> ${escapeHtml(state.newHwSubject)}</div>
        <div class="bot-line">${em('⏳')} <strong>Срок сдачи:</strong> ${escapeHtml(state.tomorrowDate)} (Завтра)</div>
        <div class="bot-spacer"></div>
        <div class="bot-line">${em('💬')} Отправь задание прямо в этот чат. Ты можешь использовать:</div>
        <div class="bot-bullet"><span class="bot-bullet-dot">•</span><span>Просто текст</span></div>
        <div class="bot-bullet"><span class="bot-bullet-dot">•</span><span>Фотографию (например, снимок доски)</span></div>
        <div class="bot-bullet"><span class="bot-bullet-dot">•</span><span>Фотографию с текстовой подписью</span></div>
        <div class="bot-spacer"></div>
        <div class="bot-line">${em('👇')} Если это контрольная или проект, отметь задание как важное кнопкой ниже<span class="msg-meta">${escapeHtml(tMenu)}</span></div>
      `;
      const impLabel = state.newHwImportant ? '🔥 Помечено как важное' : 'Пометить как важное';
      desiredSlots.push({
        slot: 'primary',
        kind: 'bot',
        key: 'prompt',
        html: promptHtml,
        kbRows: [
          [{ label: impLabel, action: 'toggle-imp' }],
          [{ label: 'Отмена', action: 'cancel-write' }]
        ]
      });

      if (step.type === 'bot_subject_prompt') {
        setComposerState({ inBot: true, text: '' });
      } else if (step.type === 'bot_type_hw') {
        if (animateTyping) {
          runTypingAnimation(state.newHwText);
        } else {
          setComposerState({ inBot: true, text: state.newHwText });
        }
      } else {
        setComposerState({ inBot: true, text: '' });
        desiredSlots.push({
          slot: 'user-hw',
          kind: 'out',
          key: 'user-hw',
          html: `<svg class="bubble-tail-out" viewBox="0 0 11 16"><path d="M0 0v16h11c-3.8-.5-6.8-3.4-7.5-7.4L0 0z"/></svg><div class="msg-body">${formatMentions(state.newHwText)}<span class="msg-meta"><span>${escapeHtml(tUserHw)}</span>${checkmarkSvg(true)}</span></div>`
        });

        if (step.type === 'bot_saved' || step.type === 'push_notify') {
          const savedHtml = `
            <div class="bot-line">${em('✅')} <strong>Домашнее задание успешно сохранено!</strong></div>
            <div class="bot-spacer"></div>
            <div class="bot-line">${em('📄')} <strong>Предмет:</strong> ${escapeHtml(state.newHwSubject)}</div>
            <div class="bot-line">${em('📅')} <strong>Дата сдачи:</strong> ${escapeHtml(state.tomorrowDate)} (Завтра)</div>
            <div class="bot-line">${em('🖋')} <strong>Задание:</strong> ${escapeHtml(state.newHwText)}</div>
            <div class="bot-line">${em('👤')} <strong>Автор:</strong> <span class="tg-link">${escapeHtml(state.hwAuthor)}</span><span class="msg-meta">${escapeHtml(tBotReply)}</span></div>
          `;
          desiredSlots.push({
            slot: 'reply',
            kind: 'bot',
            key: 'saved',
            html: savedHtml,
            kbRows: [
              [{ label: 'Посмотреть ДЗ', action: 'view-hw' }, { label: 'Записать еще', action: 'write-hw' }],
              [{ label: 'В главное меню', action: 'main-menu' }]
            ]
          });
          if (step.type === 'push_notify') {
            showPushBanner(true);
          }
        } else if (step.type === 'bot_view_hw') {
          desiredSlots.push({
            slot: 'reply',
            kind: 'bot',
            key: 'view_hw',
            html: buildHomeworkListHtml(true, new Set(), tBotReply),
            kbRows: [
              [{ label: 'Пред. день' }, { label: 'Сегодня' }, { label: 'След. день' }],
              [{ label: 'Отметить ДЗ', action: 'mark-hw' }, { label: 'В главное меню', action: 'main-menu' }]
            ]
          });
        } else if (step.type === 'bot_mark_screen' || step.type === 'bot_mark_toggle') {
          const hwList = computeTomorrowHomeworkList(true).filter(i => i.text);
          const isToggled = step.type === 'bot_mark_toggle';
          const markRows = hwList.map(item => {
            const checked = isToggled && item.name === markTarget;
            return [{
              label: `${item.name} [${item.text}]`,
              markSubject: item.name,
              prefixEmoji: checked ? '✅' : ''
            }];
          });
          markRows.push([{ label: 'Назад к списку ДЗ', action: 'back-to-list' }]);

          const markHtml = `
            <div class="bot-line">${em('✅')} <strong>Отметка готовых ДЗ</strong></div>
            <div class="bot-line">${em('📅')} <strong>${escapeHtml(state.tomorrowDate)} (Завтра)</strong></div>
            <div class="bot-spacer"></div>
            <div class="bot-line">Нажимайте на предметы, чтобы отметить их как выполненные или снять отметку.</div>
            <div class="bot-line bot-italic">Статус сохраняется персонально для вас.<span class="msg-meta">${escapeHtml(tBotReply)}</span></div>
          `;
          desiredSlots.push({
            slot: 'reply',
            kind: 'bot',
            key: isToggled ? 'mark_toggle' : 'mark',
            html: markHtml,
            kbRows: markRows
          });
        } else if (step.type === 'bot_back_list') {
          const doneSet = new Set([markTarget]);
          desiredSlots.push({
            slot: 'reply',
            kind: 'bot',
            key: 'back_list',
            html: buildHomeworkListHtml(true, doneSet, tBotReply),
            kbRows: [
              [{ label: 'Пред. день' }, { label: 'Сегодня' }, { label: 'След. день' }],
              [{ label: 'Отметить ДЗ', action: 'mark-hw' }, { label: 'В главное меню', action: 'main-menu' }]
            ]
          });
        } else if (step.type === 'bot_updated_menu') {
          const doneSet = new Set([markTarget]);
          desiredSlots.push({
            slot: 'reply',
            kind: 'bot',
            key: 'updated_menu',
            html: buildBotMenuHtml(true, doneSet, tUpdated),
            kbRows: [
              [{ label: 'ДЗ', action: 'view-hw' }, { label: 'Записать ДЗ', action: 'write-hw' }],
              [{ label: 'Расписание', action: 'schedule' }, { label: 'Настройки', action: 'settings' }],
              [{ label: 'Сделать объявление', action: 'announce' }]
            ]
          });
        }
      }
    }

    // Live-injected bot messages
    liveExtrasBot.forEach((m, li) => {
      if (m.authorId === 'me') {
        desiredSlots.push({
          slot: `live_${li}`,
          kind: 'out',
          key: `live_${li}`,
          html: `<svg class="bubble-tail-out" viewBox="0 0 11 16"><path d="M0 0v16h11c-3.8-.5-6.8-3.4-7.5-7.4L0 0z"/></svg><div class="msg-body">${formatMentions(m.text)}<span class="msg-meta"><span>${escapeHtml(m.time)}</span>${checkmarkSvg(true)}</span></div>`
        });
      } else {
        desiredSlots.push({
          slot: `live_${li}`,
          kind: 'in',
          key: `live_${li}`,
          html: `<svg class="bubble-tail-in" viewBox="0 0 11 16"><path d="M11 0v16H0c3.8-.5 6.8-3.4 7.5-7.4L11 0z"/></svg><div class="msg-body">${formatMentions(m.text)}<span class="msg-meta">${escapeHtml(m.time)}</span></div>`
        });
      }
    });

    // Incremental slot reconciliation (prevents scroll jump & bubble re-animation)
    const wasBotView = lastActiveView === 'bot';
    const prevScrollH = botScroll.scrollHeight;
    const desiredSlotNames = new Set(desiredSlots.map(d => d.slot));
    const existingBySlot = new Map();
    Array.from(botMessages.children).forEach(el => {
      const s = el.dataset.slot;
      if (!s || !desiredSlotNames.has(s)) {
        el.remove();
      } else {
        existingBySlot.set(s, el);
      }
    });

    desiredSlots.forEach(item => {
      const sig = `${item.key}|${item.html}|${JSON.stringify(item.kbRows || [])}`;
      const existing = existingBySlot.get(item.slot);
      if (existing) {
        if (existing.dataset.sig !== sig) {
          existing.classList.add('no-anim');
          if (item.kind === 'bot') {
            updateBotBubbleInPlace(existing, item.html, item.kbRows);
          } else {
            const bubble = existing.querySelector('.bubble');
            if (bubble) bubble.innerHTML = item.html;
          }
          existing.dataset.sig = sig;
        }
        botMessages.appendChild(existing);
      } else {
        let row;
        if (item.kind === 'bot') {
          row = renderBotBubbleWithKb(item.html, item.kbRows);
        } else {
          row = document.createElement('div');
          row.className = `msg-row ${item.kind === 'out' ? 'out' : 'in'}`;
          row.innerHTML = `<div class="bubble ${item.kind === 'out' ? 'out' : 'bot-bubble'}">${item.html}</div>`;
        }
        row.dataset.slot = item.slot;
        row.dataset.sig = sig;
        if (instant || !wasBotView) {
          row.classList.add('no-anim');
        }
        botMessages.appendChild(row);
      }
    });

    lastActiveView = 'bot';
    const shouldInstantScroll = instant || !wasBotView;
    if (shouldInstantScroll) {
      botScroll.scrollTop = botScroll.scrollHeight;
    } else if (botScroll.scrollHeight !== prevScrollH) {
      scrollChatToBottom(botScroll, false);
    }
    renderStepList(steps);
  }

  function renderQrCard() {
    qrCenterLogo.innerHTML = BOOK_ICON_SVG;
    uiQrCaption.textContent = state.botQrCaption || '@DZHUB_BOT';
    const existingSvg = qrSvgWrap.querySelector('svg.qr-code-svg');
    if (existingSvg) existingSvg.remove();
    qrSvgWrap.insertAdjacentHTML('afterbegin', QRGen.renderTelegramSVG(state.botQrUrl || 'https://t.me/dzhub_bot'));
  }

  /* ===========================================================
     11. DIRECTOR CONSOLE: STEP LIST, AUTOPLAY, LIVE INJECTOR
     =========================================================== */
  function renderStepList(steps) {
    const stepListEl = $('stepList');
    let html = '';
    let lastStage = null;
    steps.forEach((s, i) => {
      if (s.stage !== lastStage) {
        html += `<div class="stage-group-label">${escapeHtml(s.stageLabel)}</div>`;
        lastStage = s.stage;
      }
      const cls = i === currentStepIdx ? 'active' : (i < currentStepIdx ? 'done' : '');
      html += `
        <button class="step-item ${cls}" data-step-idx="${i}">
          <span class="step-num">${i}</span>
          <span class="step-title">${escapeHtml(s.title)}</span>
        </button>
      `;
    });
    stepListEl.innerHTML = html;

    const total = Math.max(1, steps.length - 1);
    $('stepCounterBadge').textContent = `Шаг ${currentStepIdx} / ${total}`;
    $('progressFill').style.width = `${(currentStepIdx / total) * 100}%`;
    $('btnPrev').disabled = currentStepIdx <= 0;
    $('btnNext').disabled = currentStepIdx >= steps.length - 1;

    const activeEl = stepListEl.querySelector('.step-item.active');
    if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
  }

  function stepNext() {
    const steps = buildScenarioSteps();
    if (currentStepIdx < steps.length - 1) {
      applyStep(currentStepIdx + 1, { fromForward: true });
      return true;
    }
    return false;
  }

  function stepPrev() {
    if (currentStepIdx > 0) {
      applyStep(currentStepIdx - 1, { fromForward: false, instant: true });
      return true;
    }
    return false;
  }

  function resetScenario() {
    stopAutoplay();
    liveExtrasGroup = [];
    liveExtrasBot = [];
    applyStep(0, { instant: true });
  }

  function scheduleNextAutoplay() {
    if (!isAutoplay) return;
    const steps = buildScenarioSteps();
    if (currentStepIdx >= steps.length - 1) {
      stopAutoplay();
      showToast('Сценарий завершён!');
      return;
    }

    const curr = steps[currentStepIdx];
    const next = steps[currentStepIdx + 1];
    let waitMs = Number(state.studio.delayMs) || 1300;

    if (curr.type === 'group_type' || curr.type === 'bot_type_hw') {
      const txtLen = curr.type === 'group_type'
        ? state.classMessages[curr.msgIndex].text.length
        : state.newHwText.length;
      waitMs = Math.max(waitMs, txtLen * (Number(state.studio.typeSpeedMs) || 38) + 450);
    } else if (curr.type === 'push_notify') {
      waitMs = Math.max(waitMs, (Number(state.studio.pushDurMs) || 2300) + 550);
    } else if (next && next.tapSelector) {
      waitMs += 260;
    }

    autoplayTimer = setTimeout(() => {
      if (!isAutoplay) return;
      stepNext();
      scheduleNextAutoplay();
    }, waitMs);
  }

  function startAutoplay() {
    const steps = buildScenarioSteps();
    if (currentStepIdx >= steps.length - 1) {
      liveExtrasGroup = [];
      liveExtrasBot = [];
      applyStep(0, { instant: true });
    }
    isAutoplay = true;
    $('btnAutoplay').textContent = '⏸ Пауза автоплея';
    $('btnAutoplay').classList.remove('btn-success');
    $('btnAutoplay').classList.add('btn-danger');
    scheduleNextAutoplay();
  }

  function stopAutoplay() {
    isAutoplay = false;
    clearTimeout(autoplayTimer);
    $('btnAutoplay').textContent = '▶ Автоплей сценария';
    $('btnAutoplay').classList.add('btn-success');
    $('btnAutoplay').classList.remove('btn-danger');
  }

  function refreshLiveAuthorSelect() {
    const sel = $('liveAuthor');
    const prev = sel.value;
    sel.innerHTML = `<option value="me">Я (исходящее)</option>` +
      state.participants.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join('');
    if (prev && Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;
  }

  function injectLiveMessage() {
    const text = $('liveText').value.trim();
    if (!text) return;
    const authorId = $('liveAuthor').value;
    const useTyping = $('liveTypeAnim').checked && authorId === 'me';
    const inBot = viewBotChat.classList.contains('hidden-right') === false;
    const nowTime = uiStatusTime.textContent;
    $('liveText').value = '';

    const pushMsg = () => {
      if (inBot) {
        liveExtrasBot.push({ authorId, text, time: nowTime });
      } else {
        liveExtrasGroup.push({ authorId, text, time: nowTime });
      }
      commitStepState(buildScenarioSteps(), currentStepIdx, { animateTyping: false });
    };

    if (useTyping) {
      runTypingAnimation(text, () => {
        setTimeout(() => {
          setComposerState({ inBot, text: '' });
          pushMsg();
        }, 200);
      });
    } else {
      pushMsg();
    }
  }

  /* ===========================================================
     12. RIGHT PANEL: LIVE EDITOR UI
     =========================================================== */
  function renderEditor() {
    const tab = state.studio.activeTab || 'phone';
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    const body = $('editorBody');

    if (tab === 'phone') {
      body.innerHTML = `
        <div class="s-card">
          <div class="s-card-title"><span>Тема и статус-бар iOS</span></div>
          <div class="btn-row">
            <button class="btn btn-sm btn-flex ${state.theme === 'light' ? 'btn-primary' : ''}" data-set-theme="light">☀️ Светлая</button>
            <button class="btn btn-sm btn-flex ${state.theme === 'dark' ? 'btn-primary' : ''}" data-set-theme="dark">🌙 Тёмная</button>
          </div>
          <div class="field-row">
            <div class="field">
              <label>Время статус-бара</label>
              <input class="input" id="edStatusTime" value="${escapeHtml(state.statusBarTime)}">
            </div>
            <div class="field">
              <label>Время сообщений</label>
              <input class="input" id="edMsgTime" value="${escapeHtml(state.msgBaseTime)}">
            </div>
          </div>
          <label class="check-row"><input type="checkbox" id="edAutoTime" ${state.autoTimeIncrement ? 'checked' : ''}> Авто-прибавка +1 мин по ходу сценария</label>
          <div class="field-row">
            <div class="field">
              <label>Заряд батареи (${state.batteryPercent}%)</label>
              <input type="range" id="edBattery" min="1" max="100" value="${state.batteryPercent}">
            </div>
            <div class="field" style="justify-content:flex-end;">
              <label class="check-row"><input type="checkbox" id="edCharging" ${state.batteryCharging ? 'checked' : ''}> Зарядка ⚡</label>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label>Сеть (${state.signalBars}/4)</label>
              <input type="range" id="edSignal" min="0" max="4" value="${state.signalBars}">
            </div>
            <div class="field">
              <label>Wi-Fi (${state.wifiBars}/3)</label>
              <input type="range" id="edWifi" min="0" max="3" value="${state.wifiBars}">
            </div>
          </div>
        </div>

        <div class="s-card">
          <div class="s-card-title"><span>Шапка группы класса</span></div>
          <div class="field">
            <label>Название группы</label>
            <input class="input" id="edGroupName" value="${escapeHtml(state.groupName)}">
          </div>
          <div class="field">
            <label>Участники (подпись)</label>
            <input class="input" id="edGroupSub" value="${escapeHtml(state.groupSubtitle)}" placeholder="например: 28 участников, 11 в сети">
          </div>
          <div class="field-row">
            <div class="field">
              <label>Инициалы аватарки</label>
              <input class="input" id="edGroupInit" maxlength="2" value="${escapeHtml(state.groupAvatarInitials)}">
            </div>
            <div class="field">
              <label>Цвет кружка</label>
              <input class="input" id="edGroupColor" type="color" value="${escapeHtml(state.groupAvatarColor)}" style="height:31px;padding:2px;">
            </div>
          </div>
          <div class="btn-row">
            <button class="btn btn-sm btn-flex" id="btnGroupPhoto">📷 Загрузить фото группы</button>
            ${state.groupAvatarMode === 'image' ? '<button class="btn btn-sm btn-danger" id="btnGroupPhotoReset">✕ Инициалы</button>' : ''}
            <input type="file" id="fileGroupPhoto" accept="image/*" style="display:none">
          </div>
        </div>

        <div class="s-card">
          <div class="s-card-title"><span>Профиль бота «ДЗ Хаб» и QR</span></div>
          <div class="field-row">
            <div class="field">
              <label>Название бота</label>
              <input class="input" id="edBotName" value="${escapeHtml(state.botName)}">
            </div>
            <div class="field">
              <label>Подпись</label>
              <input class="input" id="edBotSub" value="${escapeHtml(state.botSubtitle)}">
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label>Юзернейм бота</label>
              <input class="input" id="edBotUser" value="${escapeHtml(state.botUsername)}">
            </div>
            <div class="field">
              <label>Подпись QR-карточки</label>
              <input class="input" id="edQrCap" value="${escapeHtml(state.botQrCaption)}">
            </div>
          </div>
          <div class="field">
            <label>Ссылка внутри QR-кода</label>
            <input class="input" id="edQrUrl" value="${escapeHtml(state.botQrUrl)}">
          </div>
          <div class="btn-row">
            <button class="btn btn-sm btn-flex" id="btnBotPhoto">📷 Своя аватарка бота</button>
            ${state.botAvatarMode === 'image' ? '<button class="btn btn-sm btn-danger" id="btnBotPhotoReset">✕ Лого ДЗ Хаб</button>' : ''}
            <input type="file" id="fileBotPhoto" accept="image/*" style="display:none">
          </div>
        </div>

        <div class="s-card">
          <div class="s-card-title"><span>Дневник, даты, роль и автор</span></div>
          <div class="field">
            <label>Название дневника</label>
            <input class="input" id="edDiaryName" value="${escapeHtml(state.diaryName)}">
          </div>
          <div class="field">
            <label>Дата сегодня</label>
            <input class="input" id="edToday" value="${escapeHtml(state.todayDate)}">
          </div>
          <div class="field">
            <label>Дата завтра</label>
            <input class="input" id="edTomorrow" value="${escapeHtml(state.tomorrowDate)}">
          </div>
          <div class="field-row">
            <div class="field">
              <label>Роль пользователя</label>
              <input class="input" id="edRole" list="roleSuggestions" value="${escapeHtml(state.userRole)}">
              <datalist id="roleSuggestions">
                <option value="Владелец">
                <option value="Староста">
                <option value="Ученик">
              </datalist>
            </div>
            <div class="field">
              <label>Автор ДЗ</label>
              <input class="input" id="edHwAuthor" value="${escapeHtml(state.hwAuthor)}">
            </div>
          </div>
        </div>
      `;
      bindPhoneTabEvents();
    } else if (tab === 'classChat') {
      const partCards = state.participants.map((p, idx) => `
        <div class="item-box" data-p-idx="${idx}">
          <div class="item-box-head">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
              <div class="avatar-thumb" style="${avatarBgStyle(p)}">${renderAvatarHtml(p)}</div>
              <input class="input ed-p-name" data-idx="${idx}" value="${escapeHtml(p.name)}" placeholder="Имя / ник">
            </div>
            ${state.participants.length > 1 ? `<button class="btn btn-danger btn-xs del-p-btn" data-idx="${idx}" title="Удалить">✕</button>` : ''}
          </div>
          <div class="field-row">
            <div class="field">
              <label>Плашка роли</label>
              <input class="input ed-p-role" data-idx="${idx}" value="${escapeHtml(p.role || '')}" placeholder="староста / пусто">
            </div>
            <div class="field">
              <label>Цвет ника</label>
              <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;padding-top:3px;">
                ${TG_COLORS.map(c => `<span class="color-dot ${p.color === c ? 'selected' : ''}" data-idx="${idx}" data-color="${c}" style="background:${c}"></span>`).join('')}
                <input type="color" class="ed-p-color" data-idx="${idx}" value="${escapeHtml(p.color || '#bd584e')}" style="width:20px;height:18px;border:none;background:none;padding:0;cursor:pointer;">
              </div>
            </div>
          </div>
          <div class="btn-row">
            <button class="btn btn-xs btn-flex ed-p-upload" data-idx="${idx}">📷 Загрузить фото</button>
            ${p.avatarMode === 'image' ? `<button class="btn btn-xs ed-p-init" data-idx="${idx}">🔤 Инициалы</button>` : ''}
            <input type="file" class="ed-p-file" data-idx="${idx}" accept="image/*" style="display:none">
          </div>
        </div>
      `).join('');

      const msgCards = state.classMessages.map((m, idx) => {
        const isMe = m.authorId === 'me';
        const authorOpts = `<option value="me" ${isMe ? 'selected' : ''}>Я (исходящее)</option>` +
          state.participants.map(p => `<option value="${escapeHtml(p.id)}" ${m.authorId === p.id ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');
        return `
          <div class="item-box">
            <div class="item-box-head">
              <select class="select ed-m-author" data-idx="${idx}" style="flex:1;">${authorOpts}</select>
              <input class="input ed-m-time" data-idx="${idx}" value="${escapeHtml(m.time || '')}" placeholder="Авто" style="width:68px;text-align:center;" title="Время (оставьте пустым для Авто)">
              <button class="btn btn-xs ed-m-up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''}>▲</button>
              <button class="btn btn-xs ed-m-dn" data-idx="${idx}" ${idx === state.classMessages.length - 1 ? 'disabled' : ''}>▼</button>
              ${state.classMessages.length > 1 ? `<button class="btn btn-danger btn-xs ed-m-del" data-idx="${idx}">✕</button>` : ''}
            </div>
            <textarea class="textarea ed-m-text" data-idx="${idx}">${escapeHtml(m.text)}</textarea>
            ${isMe ? `
              <div class="btn-row" style="justify-content:space-between;">
                <label class="check-row"><input type="checkbox" class="ed-m-type" data-idx="${idx}" ${m.animateTyping ? 'checked' : ''}> Набор в строке</label>
                <label class="check-row"><input type="checkbox" class="ed-m-tap" data-idx="${idx}" ${m.tapBotLink ? 'checked' : ''}> Тап @бота</label>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      body.innerHTML = `
        <div class="s-card">
          <div class="s-card-title">
            <span>Участники чата класса</span>
            <button class="btn btn-xs btn-primary" id="btnAddPart">+ Участник</button>
          </div>
          ${partCards}
        </div>

        <div class="s-card">
          <div class="s-card-title">
            <span>Сценарий реплик класса</span>
          </div>
          ${msgCards}
          <div class="btn-row">
            <button class="btn btn-sm btn-flex" id="btnAddMsgIn">+ Одноклассник</button>
            <button class="btn btn-sm btn-primary btn-flex" id="btnAddMsgOut">+ От себя</button>
          </div>
          <div style="font-size:11px;color:var(--studio-muted);margin-top:2px;">Быстро добавить фразу одноклассника:</div>
          <div class="chip-row">
            <button class="chip quick-chip" data-txt="Тоже хз">Тоже хз</button>
            <button class="chip quick-chip" data-txt="Опять физика?">Опять физика?</button>
            <button class="chip quick-chip" data-txt="Скиньте кто-нибудь">Скиньте кто-нибудь</button>
            <button class="chip quick-chip" data-txt="Жиза 😭">Жиза 😭</button>
          </div>
        </div>
      `;
      bindClassTabEvents();
    } else if (tab === 'bot') {
      const subjOpts = Array.from(new Set([...ALL_SCHEDULE_SUBJECTS, ...state.subjects.map(s => s.name)]))
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b, 'ru'))
        .map(name => `<option value="${escapeHtml(name)}" ${state.newHwSubject === name ? 'selected' : ''}>${escapeHtml(name)}</option>`)
        .join('');

      const subjCards = state.subjects.map((s, idx) => `
        <div class="item-box">
          <div class="item-box-head">
            <input class="input ed-s-name" data-idx="${idx}" value="${escapeHtml(s.name)}" placeholder="Предмет" style="flex:1;font-weight:600;">
            <label class="check-row" title="Важное 🔥"><input type="checkbox" class="ed-s-imp" data-idx="${idx}" ${s.important ? 'checked' : ''}> 🔥</label>
            ${state.subjects.length > 1 ? `<button class="btn btn-danger btn-xs ed-s-del" data-idx="${idx}">✕</button>` : ''}
          </div>
          <input class="input ed-s-text" data-idx="${idx}" value="${escapeHtml(s.text)}" placeholder="нет задания (оставьте пустым)">
        </div>
      `).join('');

      const markOpts = state.subjects
        .filter(s => s.text && s.text.trim())
        .concat(state.newHwText.trim() && !state.subjects.some(s => s.name === state.newHwSubject && s.text.trim())
          ? [{ name: state.newHwSubject }] : [])
        .map(s => `<option value="${escapeHtml(s.name)}" ${getMarkTargetSubject() === s.name ? 'selected' : ''}>${escapeHtml(s.name)}</option>`)
        .join('');

      const pushAuthorOpts = state.participants.map(p =>
        `<option value="${escapeHtml(p.id)}" ${state.pushAuthorId === p.id ? 'selected' : ''}>${escapeHtml(p.name)}</option>`
      ).join('');

      body.innerHTML = `
        <div class="s-card">
          <div class="s-card-title"><span>Новое записываемое ДЗ (Этап 3)</span></div>
          <div class="field">
            <label>Предмет из расписания</label>
            <select class="select" id="edNewSubj">${subjOpts}</select>
          </div>
          <div class="field">
            <label>Текст задания</label>
            <input class="input" id="edNewHwText" value="${escapeHtml(state.newHwText)}">
          </div>
          <label class="check-row"><input type="checkbox" id="edNewHwImp" ${state.newHwImportant ? 'checked' : ''}> Отметить как важное 🔥</label>
        </div>

        <div class="s-card">
          <div class="s-card-title">
            <span>Предметы на завтра (Этапы 2, 5, 6)</span>
            <button class="btn btn-xs btn-primary" id="btnAddSubj">+ Предмет</button>
          </div>
          ${subjCards}
          <div class="field" style="margin-top:4px;">
            <label>Какой предмет отмечаем готовым на Этапе 5?</label>
            <select class="select" id="edMarkTarget">${markOpts}</select>
          </div>
        </div>

        <div class="s-card">
          <div class="s-card-title"><span>Push-уведомление (Этап 4)</span></div>
          <div class="field">
            <label>От кого (одноклассник)</label>
            <select class="select" id="edPushAuthor">${pushAuthorOpts}</select>
          </div>
          <div class="field">
            <label>Текст уведомления</label>
            <input class="input" id="edPushText" value="${escapeHtml(state.pushText)}">
          </div>
          <button class="btn btn-sm" id="btnPreviewPush">🔔 Показать Push сейчас</button>
        </div>
      `;
      bindBotTabEvents();
    }
  }

  function liveRefresh() {
    saveState();
    refreshLiveAuthorSelect();
    commitStepState(buildScenarioSteps(), currentStepIdx, { animateTyping: false });
  }

  function readImageAsDataUrl(file, maxSize, cb) {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let w = img.width, h = img.height;
        if (w > maxSize || h > maxSize) {
          if (w > h) { h = Math.round(h * maxSize / w); w = maxSize; }
          else { w = Math.round(w * maxSize / h); h = maxSize; }
        }
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        cb(canvas.toDataURL('image/jpeg', 0.88));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function bindPhoneTabEvents() {
    document.querySelectorAll('[data-set-theme]').forEach(b => {
      b.onclick = () => { state.theme = b.dataset.setTheme; liveRefresh(); renderEditor(); };
    });
    const bindInput = (id, key, transform = v => v) => {
      const el = $(id);
      if (!el) return;
      el.oninput = () => { state[key] = transform(el.value); liveRefresh(); };
    };
    bindInput('edStatusTime', 'statusBarTime');
    bindInput('edMsgTime', 'msgBaseTime');
    bindInput('edGroupName', 'groupName');
    bindInput('edGroupSub', 'groupSubtitle');
    bindInput('edGroupInit', 'groupAvatarInitials');
    bindInput('edGroupColor', 'groupAvatarColor');
    bindInput('edBotName', 'botName');
    bindInput('edBotSub', 'botSubtitle');
    bindInput('edBotUser', 'botUsername', v => v.replace(/^@/, ''));
    bindInput('edQrCap', 'botQrCaption');
    bindInput('edQrUrl', 'botQrUrl');
    bindInput('edDiaryName', 'diaryName');
    bindInput('edToday', 'todayDate');
    bindInput('edTomorrow', 'tomorrowDate');
    bindInput('edRole', 'userRole');
    bindInput('edHwAuthor', 'hwAuthor');

    $('edAutoTime').onchange = e => { state.autoTimeIncrement = e.target.checked; liveRefresh(); };
    $('edBattery').oninput = e => {
      state.batteryPercent = Number(e.target.value);
      e.target.previousElementSibling.textContent = `Заряд батареи (${state.batteryPercent}%)`;
      liveRefresh();
    };
    $('edCharging').onchange = e => { state.batteryCharging = e.target.checked; liveRefresh(); };
    $('edSignal').oninput = e => {
      state.signalBars = Number(e.target.value);
      e.target.previousElementSibling.textContent = `Сеть (${state.signalBars}/4)`;
      liveRefresh();
    };
    $('edWifi').oninput = e => {
      state.wifiBars = Number(e.target.value);
      e.target.previousElementSibling.textContent = `Wi-Fi (${state.wifiBars}/3)`;
      liveRefresh();
    };

    $('btnGroupPhoto').onclick = () => $('fileGroupPhoto').click();
    $('fileGroupPhoto').onchange = e => {
      const f = e.target.files[0];
      if (f) readImageAsDataUrl(f, 160, url => {
        state.groupAvatarMode = 'image';
        state.groupAvatarImage = url;
        liveRefresh(); renderEditor();
      });
    };
    if ($('btnGroupPhotoReset')) {
      $('btnGroupPhotoReset').onclick = () => {
        state.groupAvatarMode = 'initials';
        state.groupAvatarImage = '';
        liveRefresh(); renderEditor();
      };
    }

    $('btnBotPhoto').onclick = () => $('fileBotPhoto').click();
    $('fileBotPhoto').onchange = e => {
      const f = e.target.files[0];
      if (f) readImageAsDataUrl(f, 160, url => {
        state.botAvatarMode = 'image';
        state.botAvatarImage = url;
        liveRefresh(); renderEditor();
      });
    };
    if ($('btnBotPhotoReset')) {
      $('btnBotPhotoReset').onclick = () => {
        state.botAvatarMode = 'logo';
        state.botAvatarImage = '';
        liveRefresh(); renderEditor();
      };
    }
  }

  function bindClassTabEvents() {
    $('btnAddPart').onclick = () => {
      const id = 'p_' + Date.now();
      state.participants.push({
        id,
        name: 'Одноклассник',
        color: TG_COLORS[state.participants.length % TG_COLORS.length],
        role: '',
        avatarMode: 'initials',
        avatarImage: ''
      });
      liveRefresh(); renderEditor();
    };

    document.querySelectorAll('.del-p-btn').forEach(b => {
      b.onclick = () => {
        const idx = Number(b.dataset.idx);
        const removed = state.participants[idx];
        state.participants.splice(idx, 1);
        const fallback = state.participants[0].id;
        state.classMessages.forEach(m => { if (m.authorId === removed.id) m.authorId = fallback; });
        if (state.pushAuthorId === removed.id) state.pushAuthorId = fallback;
        liveRefresh(); renderEditor();
      };
    });

    document.querySelectorAll('.ed-p-name').forEach(el => {
      el.oninput = () => { state.participants[Number(el.dataset.idx)].name = el.value; liveRefresh(); };
    });
    document.querySelectorAll('.ed-p-role').forEach(el => {
      el.oninput = () => { state.participants[Number(el.dataset.idx)].role = el.value; liveRefresh(); };
    });
    document.querySelectorAll('.color-dot').forEach(el => {
      el.onclick = () => {
        state.participants[Number(el.dataset.idx)].color = el.dataset.color;
        liveRefresh(); renderEditor();
      };
    });
    document.querySelectorAll('.ed-p-color').forEach(el => {
      el.oninput = () => { state.participants[Number(el.dataset.idx)].color = el.value; liveRefresh(); };
    });
    document.querySelectorAll('.ed-p-upload').forEach(b => {
      b.onclick = () => document.querySelector(`.ed-p-file[data-idx="${b.dataset.idx}"]`).click();
    });
    document.querySelectorAll('.ed-p-file').forEach(inp => {
      inp.onchange = e => {
        const f = e.target.files[0];
        if (f) readImageAsDataUrl(f, 160, url => {
          const p = state.participants[Number(inp.dataset.idx)];
          p.avatarMode = 'image';
          p.avatarImage = url;
          liveRefresh(); renderEditor();
        });
      };
    });
    document.querySelectorAll('.ed-p-init').forEach(b => {
      b.onclick = () => {
        const p = state.participants[Number(b.dataset.idx)];
        p.avatarMode = 'initials';
        p.avatarImage = '';
        liveRefresh(); renderEditor();
      };
    });

    // Messages editor
    document.querySelectorAll('.ed-m-author').forEach(el => {
      el.onchange = () => {
        state.classMessages[Number(el.dataset.idx)].authorId = el.value;
        liveRefresh(); renderEditor();
      };
    });
    document.querySelectorAll('.ed-m-time').forEach(el => {
      el.oninput = () => { state.classMessages[Number(el.dataset.idx)].time = el.value; liveRefresh(); };
    });
    document.querySelectorAll('.ed-m-text').forEach(el => {
      el.oninput = () => { state.classMessages[Number(el.dataset.idx)].text = el.value; liveRefresh(); };
    });
    document.querySelectorAll('.ed-m-type').forEach(el => {
      el.onchange = () => { state.classMessages[Number(el.dataset.idx)].animateTyping = el.checked; liveRefresh(); };
    });
    document.querySelectorAll('.ed-m-tap').forEach(el => {
      el.onchange = () => { state.classMessages[Number(el.dataset.idx)].tapBotLink = el.checked; liveRefresh(); };
    });
    document.querySelectorAll('.ed-m-up').forEach(b => {
      b.onclick = () => {
        const i = Number(b.dataset.idx);
        if (i > 0) {
          [state.classMessages[i - 1], state.classMessages[i]] = [state.classMessages[i], state.classMessages[i - 1]];
          liveRefresh(); renderEditor();
        }
      };
    });
    document.querySelectorAll('.ed-m-dn').forEach(b => {
      b.onclick = () => {
        const i = Number(b.dataset.idx);
        if (i < state.classMessages.length - 1) {
          [state.classMessages[i + 1], state.classMessages[i]] = [state.classMessages[i], state.classMessages[i + 1]];
          liveRefresh(); renderEditor();
        }
      };
    });
    document.querySelectorAll('.ed-m-del').forEach(b => {
      b.onclick = () => {
        state.classMessages.splice(Number(b.dataset.idx), 1);
        const steps = buildScenarioSteps();
        if (currentStepIdx >= steps.length) currentStepIdx = steps.length - 1;
        liveRefresh(); renderEditor();
      };
    });

    $('btnAddMsgIn').onclick = () => {
      const alt = state.participants[1] || state.participants[0];
      state.classMessages.push({
        id: 'm_' + Date.now(),
        authorId: alt.id,
        text: 'Тоже хз',
        time: '',
        animateTyping: false,
        tapBotLink: false
      });
      liveRefresh(); renderEditor();
    };
    $('btnAddMsgOut').onclick = () => {
      state.classMessages.push({
        id: 'm_' + Date.now(),
        authorId: 'me',
        text: 'Сейчас гляну в боте',
        time: '',
        animateTyping: true,
        tapBotLink: false
      });
      liveRefresh(); renderEditor();
    };
    document.querySelectorAll('.quick-chip').forEach(c => {
      c.onclick = () => {
        const alt = state.participants[1] || state.participants[0];
        // Insert right after the first question if there are outgoing replies after it
        const insertAt = Math.min(1, state.classMessages.length);
        state.classMessages.splice(insertAt, 0, {
          id: 'm_' + Date.now(),
          authorId: alt.id,
          text: c.dataset.txt,
          time: '',
          animateTyping: false,
          tapBotLink: false
        });
        liveRefresh(); renderEditor();
      };
    });
  }

  function bindBotTabEvents() {
    $('edNewSubj').onchange = e => { state.newHwSubject = e.target.value; liveRefresh(); renderEditor(); };
    $('edNewHwText').oninput = e => { state.newHwText = e.target.value; liveRefresh(); };
    $('edNewHwImp').onchange = e => { state.newHwImportant = e.target.checked; liveRefresh(); };

    $('btnAddSubj').onclick = () => {
      state.subjects.push({ id: 's_' + Date.now(), name: 'Физика', text: '', important: false });
      liveRefresh(); renderEditor();
    };
    document.querySelectorAll('.ed-s-name').forEach(el => {
      el.oninput = () => { state.subjects[Number(el.dataset.idx)].name = el.value; liveRefresh(); };
    });
    document.querySelectorAll('.ed-s-text').forEach(el => {
      el.oninput = () => { state.subjects[Number(el.dataset.idx)].text = el.value; liveRefresh(); };
    });
    document.querySelectorAll('.ed-s-imp').forEach(el => {
      el.onchange = () => { state.subjects[Number(el.dataset.idx)].important = el.checked; liveRefresh(); };
    });
    document.querySelectorAll('.ed-s-del').forEach(b => {
      b.onclick = () => { state.subjects.splice(Number(b.dataset.idx), 1); liveRefresh(); renderEditor(); };
    });

    $('edMarkTarget').onchange = e => { state.markDoneSubject = e.target.value; liveRefresh(); };
    $('edPushAuthor').onchange = e => { state.pushAuthorId = e.target.value; liveRefresh(); };
    $('edPushText').oninput = e => { state.pushText = e.target.value; liveRefresh(); };
    $('btnPreviewPush').onclick = () => showPushBanner(true);
  }

  /* ===========================================================
     13. TOAST, SCALE, PRESETS, INTERACTIVE PHONE CLICKS & HOTKEYS
     =========================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const t = $('studioToast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function applyStudioVisualSettings() {
    const sc = Number(state.studio.scale) || 100;
    phoneScaleWrap.style.transform = `scale(${sc / 100})`;
    $('valScale').textContent = `${sc}%`;
    $('rngScale').value = sc;

    iphoneBezel.classList.toggle('no-bezel', !state.studio.showBezel);
    $('chkBezel').checked = !!state.studio.showBezel;
    $('chkTapRing').checked = !!state.studio.showTapRing;

    $('rngDelay').value = state.studio.delayMs;
    $('valDelay').textContent = `${(state.studio.delayMs / 1000).toFixed(1)} с`;
    $('rngTypeSpeed').value = state.studio.typeSpeedMs;
    $('valTypeSpeed').textContent = `${state.studio.typeSpeedMs} мс`;
    $('rngPushDur').value = state.studio.pushDurMs;
    $('valPushDur').textContent = `${(state.studio.pushDurMs / 1000).toFixed(1)} с`;
  }

  function bindGlobalEvents() {
    $('btnPrev').onclick = () => { stopAutoplay(); stepPrev(); };
    $('btnNext').onclick = () => { stopAutoplay(); stepNext(); };
    $('btnReset').onclick = resetScenario;
    $('btnAutoplay').onclick = () => isAutoplay ? stopAutoplay() : startAutoplay();

    $('stepList').onclick = e => {
      const btn = e.target.closest('.step-item');
      if (!btn) return;
      stopAutoplay();
      applyStep(Number(btn.dataset.stepIdx), { instant: true });
    };

    $('rngDelay').oninput = e => {
      state.studio.delayMs = Number(e.target.value);
      $('valDelay').textContent = `${(state.studio.delayMs / 1000).toFixed(1)} с`;
      saveState();
    };
    $('rngTypeSpeed').oninput = e => {
      state.studio.typeSpeedMs = Number(e.target.value);
      $('valTypeSpeed').textContent = `${state.studio.typeSpeedMs} мс`;
      saveState();
    };
    $('rngPushDur').oninput = e => {
      state.studio.pushDurMs = Number(e.target.value);
      $('valPushDur').textContent = `${(state.studio.pushDurMs / 1000).toFixed(1)} с`;
      saveState();
    };

    $('rngScale').oninput = e => {
      state.studio.scale = Number(e.target.value);
      applyStudioVisualSettings();
      saveState();
    };
    $('chkBezel').onchange = e => {
      state.studio.showBezel = e.target.checked;
      applyStudioVisualSettings();
      saveState();
    };
    $('chkTapRing').onchange = e => {
      state.studio.showTapRing = e.target.checked;
      saveState();
    };

    $('btnObsClean').onclick = () => studioShell.classList.add('clean-obs');
    $('btnExitObs').onclick = () => studioShell.classList.remove('clean-obs');

    $('btnLiveSend').onclick = injectLiveMessage;
    $('liveText').onkeydown = e => {
      if (e.key === 'Enter') { e.preventDefault(); injectLiveMessage(); }
    };

    document.querySelectorAll('.tab-btn').forEach(b => {
      b.onclick = () => {
        state.studio.activeTab = b.dataset.tab;
        saveState();
        renderEditor();
      };
    });

    // Export / Import JSON & Reset
    $('btnExportJson').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dzhub-scenario-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Пресет экспортирован в JSON');
    };
    $('btnImportJson').onclick = () => $('fileImportJson').click();
    $('fileImportJson').onchange = e => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          const def = createDefaultState();
          state = { ...def, ...parsed, studio: { ...def.studio, ...(parsed.studio || {}) } };
          saveState();
          applyStudioVisualSettings();
          refreshLiveAuthorSelect();
          renderEditor();
          resetScenario();
          showToast('Пресет загружен!');
        } catch {
          showToast('Ошибка: некорректный JSON');
        }
      };
      r.readAsText(f);
      e.target.value = '';
    };
    $('btnResetDefaults').onclick = () => {
      if (!confirm('Сбросить все тексты, участников и настройки к стандартным?')) return;
      localStorage.removeItem(STORAGE_KEY);
      state = createDefaultState();
      saveState();
      applyStudioVisualSettings();
      refreshLiveAuthorSelect();
      renderEditor();
      resetScenario();
      showToast('Настройки сброшены к стандарту');
    };

    // Direct interactive taps inside the phone screen
    iphoneScreen.addEventListener('click', e => {
      const link = e.target.closest('.tg-link');
      if (link && viewGroupChat.classList.contains('hidden-left') === false) {
        const steps = buildScenarioSteps();
        const menuIdx = steps.findIndex(s => s.type === 'bot_menu_init');
        if (menuIdx >= 0) {
          showTouchAtElement(link);
          setTimeout(() => applyStep(menuIdx, { fromForward: true }), 200);
        }
        return;
      }
      const btn = e.target.closest('.inline-btn');
      if (btn) {
        stopAutoplay();
        const steps = buildScenarioSteps();
        const nextStep = steps[currentStepIdx + 1];
        if (nextStep && nextStep.tapSelector && btn.matches(nextStep.tapSelector)) {
          stepNext();
        } else {
          showTouchAtElement(btn);
          const actionMap = {
            'write-hw': 'bot_pick_subject',
            'view-hw': 'bot_view_hw',
            'mark-hw': 'bot_mark_screen',
            'back-to-list': 'bot_back_list',
            'main-menu': 'bot_updated_menu'
          };
          const targetType = actionMap[btn.dataset.action];
          if (targetType) {
            const found = steps.findIndex(s => s.type === targetType);
            if (found >= 0) setTimeout(() => applyStep(found, { instant: true }), 200);
          } else if (btn.dataset.subject === state.newHwSubject) {
            const found = steps.findIndex(s => s.type === 'bot_subject_prompt');
            if (found >= 0) setTimeout(() => applyStep(found, { instant: true }), 200);
          } else if (btn.dataset.markSubject) {
            const found = steps.findIndex(s => s.type === 'bot_mark_toggle');
            if (found >= 0) setTimeout(() => applyStep(found, { instant: true }), 200);
          }
        }
      }
    });

    uiBackBtn.onclick = () => {
      stopAutoplay();
      const steps = buildScenarioSteps();
      if (steps[currentStepIdx].stage >= 2) {
        const lastGroupIdx = steps.findLastIndex(s => s.stage === 1);
        if (lastGroupIdx >= 0) applyStep(lastGroupIdx, { instant: true });
      }
    };

    qrOverlay.onclick = () => {
      // Allow clicking QR overlay to go back a step if needed during testing
    };

    // Keyboard shortcuts (ArrowLeft, ArrowRight, Space) - ignore when typing in inputs
    window.addEventListener('keydown', e => {
      const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowRight' || e.code === 'Space') {
        e.preventDefault();
        stopAutoplay();
        stepNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stopAutoplay();
        stepPrev();
      } else if (e.key === 'Escape' && studioShell.classList.contains('clean-obs')) {
        studioShell.classList.remove('clean-obs');
      }
    });
  }

  /* ===========================================================
     14. INITIALIZE STUDIO
     =========================================================== */
  function init() {
    applyStudioVisualSettings();
    refreshLiveAuthorSelect();
    renderEditor();
    bindGlobalEvents();
    applyStep(0, { instant: true });
  }

  init();
})();
