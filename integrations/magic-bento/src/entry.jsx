import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import MagicBento from './MagicBento';
import './matrix-bento.css';

function Diagram({kind}) {
  const id = 'matrix-diagram-' + kind;
  return <svg className="matrix-diagram" viewBox="0 0 320 110" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#c2aaff"/><stop offset="1" stopColor="#7143e0"/>
      </linearGradient>
    </defs>
    {kind === 'target' && <g stroke={'url(#'+id+')'} strokeWidth="1.5">
      <circle cx="160" cy="55" r="43" opacity=".35"/><circle cx="160" cy="55" r="29" opacity=".6"/><circle cx="160" cy="55" r="14"/>
      <path d="M104 55h34m44 0h34M160 4v29m0 44v29" opacity=".55"/>
      <circle cx="160" cy="55" r="4" fill="#c2aaff"/><circle cx="187" cy="34" r="4" fill="#ab87ff"/>
      <path d="M37 34h35l24 21h18m110 0h20l22-22h17M40 78h33l23-23" opacity=".45"/>
      <circle cx="37" cy="34" r="3"/><circle cx="40" cy="78" r="3"/><circle cx="283" cy="33" r="3"/>
    </g>}
    {kind === 'message' && <g stroke={'url(#'+id+')'} strokeWidth="1.5">
      <rect x="45" y="20" width="150" height="52" rx="12" fill="#251b3d"/>
      <path d="M62 36h76m-76 9h108m-108 9h57" opacity=".75"/>
      <rect x="124" y="48" width="151" height="48" rx="12" fill="#32204f"/>
      <path d="M142 64h99m-99 10h68" opacity=".85"/><circle cx="255" cy="77" r="5" fill="#aa86ff"/>
    </g>}
    {kind === 'calendar' && <g stroke={'url(#'+id+')'} strokeWidth="1.5">
      <rect x="88" y="16" width="144" height="82" rx="12" fill="#281d42"/>
      <path d="M88 37h144M112 10v15m96-15v15" strokeLinecap="round"/>
      <path d="M108 53h21m-21 13h21m-21 13h21" opacity=".55"/>
      <rect x="145" y="47" width="69" height="37" rx="8" fill="#473069"/>
      <path d="m165 65 7 7 15-16" stroke="#dacaff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </g>}
  </svg>;
}

const cards = [
  {kind:'target', number:'01', title:'Un ciblage adapté', description:'Une liste de décideurs alignée sur votre offre.', href:'#methode', action:'Voir la méthode'},
  {kind:'message', number:'02', title:'Des échanges personnalisés', description:'Messages LinkedIn, appels et relances.', href:'#methode', action:'Voir la méthode'},
  {kind:'calendar', number:'03', title:'Des rendez-vous qualifiés', description:'Le besoin, le budget et le contexte transmis à votre équipe.', href:'#resultats', action:'Voir les résultats'}
].map(item => ({...item, content:<div className="matrix-bento-inner">
  <span className="matrix-bento-number">MATRIX / {item.number}</span>
  <Diagram kind={item.kind}/>
  <h3>{item.title}</h3><p>{item.description}</p>
  <span className="matrix-bento-action">{item.action} <span aria-hidden="true">↗</span></span>
</div>}));

function App() {
  useEffect(() => {
    const fallback = document.querySelector('.matrix-key-points');
    if (fallback) fallback.hidden = true;
  }, []);
  return <MagicBento className="matrix-bento" items={cards} columns={3} rowHeight={310} gap={16}
    radius={20} theme="dark" glowColor="#a77aff" textAutoHide={false}
    enableBorderGlow enableSpotlight spotlightRadius={260} clickEffect intro />;
}
const mount = document.getElementById('matrix-bento');
if (mount && 'ResizeObserver' in window && 'IntersectionObserver' in window) {
  mount.hidden = false;
  createRoot(mount).render(<App/>);
}
