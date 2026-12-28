import React from 'react';
import { createRoot } from 'react-dom/client';
import GlassFolder, { type ArtRecipe } from './glass-folder-cards';

const names: Record<string, string> = {riseup:'Riseup Consulting',franceia:'France IA',wattlift:'Wattlift'};
const recipes: Record<string, ArtRecipe> = {
  riseup: {style:'streak',colors:['#19132c','#593994','#b79aff','#372467','#12182e','#6786b8'],scale:.8,warp:1.6,angle:-.55,gloss:.32,veins:.1},
  franceia: {style:'marble',colors:['#141226','#3e2d71','#7860c9','#ad93fa','#34345b','#14182d'],scale:.75,warp:2.8,angle:.7,gloss:.35,veins:.35},
  wattlift: {style:'streak',colors:['#111b29','#225566','#70a7ae','#554279','#241b3d','#ab88e8'],scale:.7,warp:1.9,angle:.4,gloss:.28,veins:.1}
};
document.querySelectorAll<HTMLElement>('[data-folder-art]').forEach((el) => {
  const key = el.dataset.folderArt || '';
  if (!recipes[key]) return;
  createRoot(el).render(<GlassFolder label={names[key] || "Dossier Matrix"} meta="Dossier client" tone="dark"
    art={recipes[key]} seed={key === 'riseup' ? 3 : key === 'franceia' ? 8 : 13}
    action="none" files={[]} width={216} appear={false} />);
});
