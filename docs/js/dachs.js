// ===== ダックスのイラスト（SVG）を作る関数 =====
// mood：にっこり / ふつう / しんぱい
// face：true なら顔だけのアップ
function dachsSVG(mood = "ふつう", face = false) {
  const viewBox = face ? "26 32 150 130" : "0 0 200 240";

  const faces = {
    "ふつう": `
      <circle cx="78" cy="88" r="7.5" fill="#5A4A48"/><circle cx="79.5" cy="86.5" r="3" fill="#FFFFFF"/>
      <circle cx="122" cy="86" r="8" fill="#5A4A48"/><circle cx="123.5" cy="84.5" r="3.2" fill="#FFFFFF"/>
      <path d="M93 117 H101" stroke="#5A4A48" stroke-width="3" stroke-linecap="round"/>`,
    "にっこり": `
      <path d="M70 90 Q78 80 86 90 M114 88 Q122 78 130 88" stroke="#5A4A48" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M90 115 Q97 124 104 115" stroke="#5A4A48" stroke-width="3" fill="#E88F7E" stroke-linejoin="round"/>
      <ellipse cx="66" cy="104" rx="8" ry="5" fill="#E88F7E" opacity="0.6"/><ellipse cx="134" cy="102" rx="8" ry="5" fill="#E88F7E" opacity="0.6"/>`,
    "しんぱい": `
      <circle cx="78" cy="90" r="6.5" fill="#5A4A48"/><circle cx="79.5" cy="88.5" r="2.6" fill="#FFFFFF"/>
      <circle cx="122" cy="88" r="7" fill="#5A4A48"/><circle cx="123.5" cy="86.5" r="2.8" fill="#FFFFFF"/>
      <path d="M68 76 L86 72 M114 70 L132 74" stroke="#5A4A48" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M90 119 Q94 115 98 119 Q102 123 106 119" stroke="#5A4A48" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M156 34 Q140 58 145 70 Q156 80 166 70 Q171 58 156 34 Z" fill="#B9D3E0" stroke="#5A4A48" stroke-width="3" stroke-linejoin="round"/>
      <path d="M150 58 Q149 64 152 68" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  };

  return `
    <svg class="c-dachs" viewBox="${viewBox}" role="img" aria-label="ダックスフンド（${mood}）">
      <g stroke="#5A4A48" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="#F0B48C">
        <path d="M132 168 Q152 152 156 138 Q166 156 140 182 Z"/>
        <path d="M82 136 Q56 172 64 206 Q100 216 136 206 Q144 168 122 136 Z"/>
        <ellipse cx="146" cy="198" rx="17" ry="9"/>
        <ellipse cx="66" cy="194" rx="13" ry="25" transform="rotate(-28 66 194)"/>
        <ellipse cx="118" cy="200" rx="16" ry="27" transform="rotate(12 118 200)"/>
        <ellipse cx="100" cy="88" rx="58" ry="52"/>
        <path d="M54 62 Q30 92 34 136 Q44 158 64 146 Q66 138 60 126 Q56 98 62 70 Z"/>
        <path d="M146 62 Q172 92 168 136 Q158 158 138 146 Q136 138 142 126 Q146 98 140 70 Z"/>
        <ellipse cx="98" cy="112" rx="17" ry="14"/>
      </g>
      <ellipse cx="96" cy="101" rx="7" ry="3.5" fill="#5A4A48"/>
      ${faces[mood] || faces["ふつう"]}
    </svg>`;
}
