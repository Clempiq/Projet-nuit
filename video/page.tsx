/** Page animée de la vidéo de présentation : window.poser(t) place tout à l'instant t. */
import React from 'react';
import { writeFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { parId } from '../src/contenu/cachettes';
import { UNIVERS } from '../src/contenu/univers';
import { DessinSvg } from '../src/dessins/Dessin';
import { CADRE_MASCOTTE, EMBLEMES, mascotte } from '../src/dessins/mascotte';
import { OBJETS } from '../src/dessins/objets';
import { typo } from '../src/moteur/texte';
const o = (id: string) => renderToStaticMarkup(<DessinSvg dessin={OBJETS[id]} />);
const m = (id: Parameters<typeof mascotte>[0]) => renderToStaticMarkup(<DessinSvg dessin={mascotte(id)} cadre={CADRE_MASCOTTE} />);
const pieces: [string, string, string[]][] = [['Chambre', 'var(--rose)', ['armoire', 'lit', 'doudou']], ['Salle de bain', 'var(--ciel)', ['baignoire', 'serviette']], ['Cuisine', 'var(--menthe)', ['frigo', 'table']], ['Salon', '#ffe19a', ['canape', 'lampe', 'plante']]];
const vers = parId.get('frigo')!.enigmes.moyens.map(typo);
const racine = `file://${process.cwd()}/public`;
writeFileSync('video/page.html', `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:B;src:url(${racine}/fonts/BagelFatOne.ttf)}@font-face{font-family:A;src:url(${racine}/fonts/Andika-Regular.ttf)}
:root{--encre:#1F2A5A;--tomate:#F2573D;--soleil:#FFC83D;--menthe:#8FD3B6;--ciel:#BFE3F2;--rose:#F9B4C0}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;overflow:hidden;background:var(--soleil);color:var(--encre);font-family:B;position:relative;font-variant-ligatures:none}
.p{position:absolute}svg{display:block;width:100%;height:100%}
h1{font-weight:400;font-size:104px;line-height:1.06;text-align:center;left:70px;right:70px;top:190px;text-wrap:balance}
#maison{left:90px;top:660px;width:900px;transform-origin:50% 60%}#toit{height:190px}#etages{display:grid;grid-template-columns:repeat(10,1fr);gap:7px;background:var(--encre);border:7px solid var(--encre);margin:0 34px}
.piece{padding:62px 10px 14px;position:relative;display:flex;justify-content:center}.piece b{position:absolute;top:12px;left:20px;font:400 30px B}.ob{width:136px;height:136px;position:relative}.ok{position:absolute;right:-6px;top:-10px;width:56px;height:56px;border-radius:50%;background:var(--encre);color:#fff;display:grid;place-items:center;font:700 34px sans-serif}
#carte{left:80px;right:80px;top:640px;background:#fff;border:7px solid var(--encre);border-radius:44px;overflow:hidden}#carte header{background:var(--menthe);border-bottom:7px solid var(--encre);padding:30px 40px;display:flex;align-items:center;gap:30px;font-size:44px}#carte header i{width:104px;height:104px;border-radius:50%;background:#fff;border:7px solid var(--encre);display:grid;place-items:center;font-style:normal;font-size:56px;flex:none}
.vers{font:51px/1.55 A;padding:0 52px;white-space:nowrap}.vers:first-of-type{padding-top:44px}#rep{height:330px;margin:26px 0 40px;display:grid;place-items:center}#rep div{width:300px;height:300px}
.page{width:600px;left:240px;top:640px;border:5px solid var(--encre);border-radius:10px;background:#fff;transform-origin:50% 100%}.page img{display:block;width:100%}
#troupe{left:40px;right:40px;top:640px;display:grid;grid-template-columns:repeat(3,1fr);gap:26px 10px}#troupe div{height:300px}
#sous{left:80px;right:80px;top:1660px;text-align:center;font-size:58px}
</style>
<h1 class="p" id="t1">Un trésor est caché dans cette maison</h1><h1 class="p" id="t2">Cochez vos vraies cachettes</h1><h1 class="p" id="t3">Farfouillo écrit les énigmes</h1><h1 class="p" id="t4">Imprimez, cachez, jouez !</h1><h1 class="p" id="t5" style="font-size:150px">Farfouillo</h1>
<div class="p" id="maison"><svg id="toit" viewBox="0 0 900 190" style="height:190px"><path d="M456 16L886 190H38Z" fill="#F2573D"/><path d="M450 10L884 188H16Z" fill="none" stroke="#1F2A5A" stroke-width="7" stroke-linejoin="round"/></svg>
<div id="etages">${pieces.map(([n, c, l], i) => `<div class="piece" style="background:${c};grid-column:span ${[6, 4, 4, 6][i]}"><b>${n}</b>${l.map((x) => `<div class="ob" data-o="${x}">${o(x)}<span class="ok">✓</span></div>`).join('')}</div>`).join('')}</div></div>
<div class="p" id="heros" style="left:590px;top:1330px;width:430px;height:580px">${m('detectives')}</div>
<div class="p" id="carte"><header><i>1</i>Je suis dans la maison…</header>${vers.map((v) => `<p class="vers">${v}</p>`).join('')}<div id="rep"><div>${o('frigo')}</div></div></div>
${[2, 5, 4, 3, 1].map((n) => `<div class="p page" data-n="${n}"><img src="${racine}/images/apercu/pirates-${n}.webp"></div>`).join('')}
<div class="p" id="tresor" style="left:340px;top:1500px;width:400px;height:400px">${renderToStaticMarkup(<DessinSvg dessin={EMBLEMES.pirates.tresor} />)}</div>
<div class="p" id="troupe">${UNIVERS.map((u) => `<div>${m(u.id)}</div>`).join('')}</div><p class="p" id="sous">La chasse au trésor à imprimer, écrite pour votre maison.</p>
<script>{
const $=(s)=>document.querySelector(s),$$=(s)=>[...document.querySelectorAll(s)];
const borne=(x)=>Math.max(0,Math.min(1,x)),sortie=(x)=>1-(1-borne(x))**3;
const rebond=(x)=>{x=borne(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const S=[0,3,7.2,12.4,16.4,20.4];
const vu=(e,a,tr)=>{e.style.opacity=a;e.style.visibility=a>0?'visible':'hidden';if(tr!==undefined)e.style.transform=tr};
const titre=(i,t)=>{const a=S[i-1],z=S[i];const e=sortie((t-a)/.4),s=i<5?borne((t-z+.22)/.22):0;vu($('#t'+i),t>=a&&t<z?e*(1-s):0,'translateY('+(1-e)*60+'px)')};
window.DUREE=S[5];
window.poser=(t)=>{for(let i=1;i<=5;i++)titre(i,t);
document.body.style.background=['var(--soleil)','var(--soleil)','var(--ciel)','var(--rose)','var(--soleil)'][S.findLastIndex((x)=>x<=t)]??'var(--soleil)';
const mz=borne((t-S[2]+.3)/.3);vu($('#maison'),t<S[2]?1-mz:0,'translateY('+(1-rebond(t/.6))*500+'px) scale('+(1+.03*sortie((t-S[1])/.5))+')');
const h=t<S[2]?rebond((t-.8)/.5):0;vu($('#heros'),t>.8&&t<S[2]?1-mz:0,'translate('+(1-h)*420+'px,0) rotate('+Math.sin(t*4)*1.6+'deg)');
$$('.ob').forEach((e,i)=>{const ordre=['frigo','lit','baignoire','canape','plante','armoire'].indexOf(e.dataset.o),d=S[1]+.7+ordre*.48,k=ordre<0?0:rebond((t-d)/.28);vu(e.lastChild,ordre>=0&&t>d?1:0,'scale('+k+')');const s=ordre>=0?Math.sin(borne((t-d)/.35)*Math.PI)*.16:0;e.firstChild.style.transform='scale('+(1+s)+')'});
const c=rebond((t-S[2])/.5);vu($('#carte'),t>=S[2]&&t<S[3]?1-borne((t-S[3]+.25)/.25):0,'translateY('+(1-c)*900+'px) rotate('+(1-c)*-6+'deg)');
$$('.vers').forEach((e,i)=>vu(e,sortie((t-S[2]-.55-i*.62)/.35),'translateX('+(1-sortie((t-S[2]-.55-i*.62)/.35))*-40+'px)'));
const r=rebond((t-S[2]-3.5)/.4);vu($('#rep'),t>S[2]+3.5?1:0,'scale('+r+')');
$$('.page').forEach((e,i)=>{const d=S[3]+.1+i*.22,k=rebond((t-d)/.5),a=[-15,13,-7,6,0][i];vu(e,t>d&&t<S[4]?1-borne((t-S[4]+.25)/.25):0,'translate('+a*13*k+'px,'+(1-k)*1100+'px) rotate('+a*k+'deg)')});
const q=rebond((t-S[3]-1.9)/.45);vu($('#tresor'),t>S[3]+1.9&&t<S[4]?1-borne((t-S[4]+.25)/.25):0,'scale('+q+')');
$$('#troupe div').forEach((e,i)=>{const d=S[4]+.25+i*.09,k=rebond((t-d)/.4);vu(e,t>d?1:0,'translateY('+((1-k)*200+Math.sin(t*5+i)*5)+'px)')});vu($('#troupe'),t>=S[4]?1:0);
vu($('#sous'),sortie((t-S[4]-1.3)/.4))};poser(0)}</script>`);
