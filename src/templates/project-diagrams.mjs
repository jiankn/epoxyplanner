// Small isometric sketches. Each drawing shares a 260 × 130 coordinate system.
const art = {
  volume: `
    <path class="glass" d="M27 69 165 22l68 31-138 48Z"/>
    <path fill="#dcecff" d="m27 69 68 32v19L27 87Z"/>
    <path fill="#81b2ff" d="m95 101 138-48v19L95 120Z"/>
    <path stroke="#fff" opacity=".75" d="M50 72 179 28M62 77l129-44M73 83l129-45"/>
    <path d="M24 60 160 13m-139 43 6 8M157 9l6 8m15 1 56 25m-59-22 6-6m50 31 6-6M243 54v18m-4-18h8m-8 18h8"/> `,
  ratio: `
    <path fill="#eaf3ff" d="M43 26h99l-11 76c-2 21-74 21-77 0Z"/>
    <path class="glass" d="M48 57h90l-7 45c-2 21-74 21-77 0Z"/>
    <ellipse cx="93" cy="57" rx="45" ry="12" fill="#98d9ff"/>
    <ellipse cx="93" cy="26" rx="50" ry="14" fill="#fff"/>
    <path fill="#f8fbff" d="M154 55h66l-7 54c-2 14-49 14-51 0Z"/>
    <path class="glass" d="M159 84h58l-4 25c-2 14-49 14-51 0Z"/>
    <ellipse cx="188" cy="84" rx="29" ry="8" fill="#98d9ff"/>
    <ellipse cx="187" cy="55" rx="33" ry="10" fill="#fff"/>
    <path stroke="white" stroke-width="2.6" d="M70 78h12m-11 8h7m-6 8h12m91 4h10m-9 7h6"/>
    <path d="M92 26 64 2M187 55l27-34" stroke-width="4"/> `,
  mold: `
    <path fill="#dbeaff" d="m44 48 67 30v46L44 93ZM111 78l69-29v46l-69 29Z"/>
    <path class="glass" d="m44 48 70-29 66 30-69 29Z"/>
    <ellipse cx="113" cy="48" rx="33" ry="14" fill="#e4f5ff"/>
    <path d="M80 48v40a33 14 0 0 0 66 0V48" stroke-dasharray="4 4"/>
    <path fill="#e5f2ff" d="M163 33h55v61a27.5 11 0 0 1-55 0Z"/>
    <path class="glass" d="M163 51h55v43a27.5 11 0 0 1-55 0Z"/>
    <ellipse cx="190.5" cy="51" rx="27.5" ry="11" fill="#7dcaff"/>
    <ellipse cx="190.5" cy="33" rx="27.5" ry="11" fill="#fff"/>
    <path d="M172 62v27" stroke="white" stroke-width="3"/> `,
  boxes: `
    <path fill="#fff" d="m32 46 59-29 57 25v56l-59 26-57-26z"/>
    <path fill="#c2ddff" d="m89 72 59-30v56l-59 26Z"/>
    <path class="glass" d="m32 46 59-29 57 25-59 30Z"/>
    <path d="m63 31 56 25v19" stroke="white" stroke-width="8"/>
    <path d="m43 79 27 13m-27-5 17 8"/>
    <path fill="#edf6ff" d="M133 32h66v57a33 11 0 0 1-66 0Z"/>
    <path class="glass" d="M133 47a33 11 0 0 0 66 0v28a33 11 0 0 1-66 0Z"/>
    <ellipse cx="166" cy="32" rx="33" ry="11" fill="white"/>
    <path fill="#fff" d="M179 70h49v40a24.5 9 0 0 1-49 0Z"/>
    <path class="glass" d="M179 82a24.5 9 0 0 0 49 0v17a24.5 9 0 0 1-49 0Z"/>
    <ellipse cx="203.5" cy="70" rx="24.5" ry="9" fill="#e4f1ff"/> `,
  book: `
    <path class="glass" d="m29 56 100-43 101 44v18l-100 48L29 76Z"/>
    <path fill="#fff" d="m34 47 97-40 94 40v23l-95 45-96-45Z"/>
    <path fill="#e6f2ff" d="m34 47 97-40 94 40-95 45Z"/>
    <path d="m83 67 94-41M64 49l57-25m-47 30 58-25m-49 30 38-16m-17 25 59-27m-50 32 60-27M130 92v23M34 55l96 45 95-44M34 62l96 46 95-44"/>
    <path class="glass" d="m151 98 28-13v29l-15-4-13 17Z"/> `,
  mail: `
    <path fill="#fff" d="M43 37 198 6l19 86-155 31Z"/>
    <path class="glass" d="m43 37 98 34 57-65Z"/>
    <path d="m62 123 56-60m99 29-61-38"/>
    <path d="m17 62 24-5M24 78l20-4M35 93l13-3"/> `,

  garage: `
    <path fill="#f8fbff" d="m28 65 100-48 103 46v10l-99 49L28 76Z"/>
    <path fill="#bbd4ff" d="M28 65 132 111v11L28 76Z"/>
    <path fill="#76a8ff" d="M132 111 231 63v10l-99 49Z"/>
    <path class="glass" d="M28 65 128 17 231 63 132 111Z"/>
    <path stroke="white" opacity=".68" d="m61 49 104 46M94 33l104 46M62 80l100-48M97 96l100-48"/>
    <path fill="#fff" d="M28 65V29L76 6l52 11-100 48Z"/>
    <path fill="#d5e7ff" d="M28 29 76 6 128 17 77 40Z"/>
    <path fill="#fff" d="M28 29 77 40 77 87 28 65Z"/>
    <path fill="#c9e0ff" d="M77 40 128 17V64L77 87Z"/>
    <path fill="#f9fbff" d="M33 67V42l38 15v27Z"/>
    <path d="m33 48 38 15m-38-9 38 16m-38-10 38 17M55 35v-7l5 2v6"/>
    <path fill="#f5faff" d="M90 44l20-9v12l-20 9zM100 40v11"/>
    <path d="m158 111 79-38m-81 35 4 6m75-44 4 6" opacity=".7"/>`,
  segmented: `
    <path fill="#bedaff" d="M53 72v32l9 4V75m-9 29 9-4M179 39v36l8 4V43"/>
    <path fill="#e4efff" d="M97 91v31l9 4 5-3V92m-5 34V94M201 57v32l9 4 5-3V54m-5 39V56"/>
    <path fill="#fff" d="m31 59 133-47 68 31v11l-133 49-68-33Z"/>
    <path class="glass" d="M31 59 164 12l68 31-133 49Z"/>
    <path fill="#fff" d="M31 59 164 12l30 14q-25 0-33 8t-34 9q-9 9-30 12t-38 17Z
      M99 92 232 43l-26-12q-20-2-33 9t-23 12q-25 1-34 12t-43 16Z"/>
    <path fill="#8eb9ff" d="M99 92 232 43v11L99 103Z"/>
    <path fill="#1465f9" d="m59 72 14 8v10l-14-7Z"/>
    <path stroke-width="1" opacity=".55" d="m40 60 67-24m-58 27 44-16m51-20 19-7m-53 62 38-14m16-5 54-19"/>
    <path d="M28 48 148 6M27 45l2 6M147 3l2 6" opacity=".7"/>`,
  kitchen: `
    <path fill="#e1edff" d="m26 58 138-47 71 34-40 14-40-18L60 76Z"/>
    <path fill="#fafdff" d="M26 58v34l34 19V76Zm34 18 95-35 40 18v34l-40-18-95 36ZM195 59l40-14v34l-40 14Z"/>
    <path d="M155 41v34m-33 12V53m-32 12v34M60 89l95-35 40 18m-125 9 10-4m20-7 10-4m23-8 10-4m22 10 10 5" stroke-width="1.2"/>
    <path fill="#a7caff" d="m24 55 36 19 95-35 40 19 43-15v6l-43 15-40-19-95 35-36-19Z"/>
    <path class="glass" d="m24 55 140-49 74 37-43 15-40-19-95 35Z"/>
    <path fill="#fff" d="m82 43 31-11 18 9-31 11Z"/>
    <path fill="#d7e8ff" d="m88 46 25-9 12 6-25 9Z"/>
    <path d="M97 35v-9q0-9 7-6l5 3v5" stroke-width="3"/>
    <path d="m68 119 83-31m-84 28 2 6m81-37 2 6" opacity=".7"/>`,
  "garage-basement": `
    <path stroke-dasharray="4 4" d="M39 47v38m183-44v38M121 77v34"/>
    <path fill="#b4d4ff" d="m39 85 102-38 81 32v9l-101 39-82-33Z"/>
    <path fill="#edf6ff" d="m39 85 102-38 81 32-101 39Z"/>
    <path d="M121 118v9M65 94l102-37M94 106l102-38" opacity=".6"/>
    <path fill="#599bff" d="m39 41 102-37 81 31v10L121 84 39 51Z"/>
    <path class="glass" d="m39 41 102-37 81 31-101 39Z"/>
    <path d="M121 74v10"/>
    <path stroke="white" opacity=".8" d="m79 26 83 32m18-38-100 38m14-37 82 32m17-28-100 38"/>
    <path d="M235 40v39m-4-39h8m-8 39h8" opacity=".7"/>`
};

export function projectDiagram(id, key = id) {
  return `<svg class="example-art" aria-hidden="true" viewBox="0 0 260 130">
    <defs><linearGradient id="resin-${key}" x1="0" y1="0" x2=".9" y2=".6">
      <stop stop-color="#a0efff"/><stop offset=".54" stop-color="#408cff"/><stop offset="1" stop-color="#103ff1"/>
    </linearGradient></defs>
    <g stroke="#154be2" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none">
      ${art[id].replaceAll('class="glass"',`fill="url(#resin-${key})"`)}
    </g>
  </svg>`;
}
