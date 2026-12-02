export const W = 1080, H = 1920, FPS = 30;
export const timings = [0, 8.5, 18, 27, 36, 45];
export const defaultCopy = [
  {eyebrow:'A LITTLE MORE JOY THIS SEASON', title:['Season’s','Greetings'], body:['From all of us at Sunflour Bakery']},
  {eyebrow:'THE BEAUTY OF THE SEASON', title:['The sweetest','moments'], body:['are the ones we share.','With family, friends and the people','who make life special.']},
  {eyebrow:'MAKE EVERY MOMENT COUNT', title:['Share the joy.','Share the taste.'], body:['From little treats to festive gatherings,','make your celebrations a little sweeter.']},
  {eyebrow:'WITH LOVE & GRATITUDE', title:['Thank you','for choosing us.'], body:['For every visit, every order,','and every moment shared with us.','We are grateful to be part of your story.']},
  {eyebrow:'SUNFLOUR BAKERY · CALABAR', title:['Merry Christmas','& Happy New Year'], body:['Atekong Junction, Calabar','sunflourbakery.ng','WhatsApp: 09038895930']},
];
const esc = (s) => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const cream='#FFF8EC', gold='#E4BD73', red='#8F1C12', ink='#24150D';
function lines(items, y, size, color, step, family='Lato, Arial, sans-serif', italic=false) {
  return items.map((s,i)=>`<text x="540" y="${y+i*step}" text-anchor="middle" font-family="${family}" font-size="${size}" fill="${color}" ${italic?'font-style="italic"':''}>${esc(s)}</text>`).join('');
}
function branch(x,y,angle,scale=1){
  let needles='';
  for(let i=0;i<26;i++){
    const a=i*17, len=90*(1-i/30)+17, d=10*Math.sin(i*2.4);
    needles+=`<path d="M${a} 0 Q${a+10} ${-len*.65} ${a+len*.55} ${-len+d} M${a} 0 Q${a+13} ${len*.62} ${a+len*.65} ${len+d}" stroke="${['#294b36','#426345','#6b8050','#1d392c'][i%4]}" stroke-width="${2.5+(i%3)}" fill="none" stroke-linecap="round"/>`;
  }
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"><path d="M0 0 Q220 -8 470 0" stroke="#6a5530" stroke-width="9" fill="none"/>${needles}</g>`;
}
function ornament(x,y,r,color='redBall'){
  let pattern='';for(let i=0;i<15;i++){let a=i*Math.PI*2/15;let px=Math.cos(a)*r*.72,py=Math.sin(a)*r*.72;pattern+=`<circle cx="${px}" cy="${py}" r="3.5" fill="#fff0bf" opacity=".55"/>`;}
  return `<g transform="translate(${x} ${y})"><path d="M0 ${-y-60} V${-r-25}" stroke="#dfbb71" stroke-width="3"/><rect x="-27" y="${-r-21}" width="54" height="30" rx="6" fill="url(#metal)"/><circle cy="0" r="${r}" fill="url(#${color})" stroke="#d2a257" stroke-opacity=".55" stroke-width="2"/><ellipse cx="${-r*.22}" cy="${-r*.3}" rx="${r*.47}" ry="${r*.62}" fill="url(#shine)" transform="rotate(24)"/><g>${pattern}</g><path d="M${-r*.8} ${r*.22} Q0 ${r*.75} ${r*.8} ${r*.22}" fill="none" stroke="#e4bd73" opacity=".5" stroke-width="2"/></g>`;
}
function specks(light){let s='';for(let i=0;i<54;i++){const x=(i*137.37+63)%1080,y=(i*251.73+91)%1920,r=2+(i%6)*2.3;if(x>130&&x<950&&y>500&&y<1450)continue;s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${light?'#b88a39':'#ffdba0'}" opacity="${.10+(i%5)*.055}"/>`;}return s;}
function border(color){return `<rect x="46" y="46" width="988" height="1828" rx="15" fill="none" stroke="${color}" stroke-opacity=".72" stroke-width="2"/><rect x="57" y="57" width="966" height="1806" rx="10" fill="none" stroke="${color}" stroke-opacity=".32" stroke-width="1"/>`;}
function rule(y,color){return `<path d="M300 ${y}H505 M575 ${y}H780" stroke="${color}" stroke-width="2" opacity=".8"/><path d="M540 ${y-12}l12 12-12 12-12-12z" fill="${color}"/>`;}
function logo(href,y=1300,size=260){return `<circle cx="540" cy="${y+size/2}" r="${size/2+5}" fill="#fff" stroke="#d9b875" stroke-width="2"/><image xlink:href="${esc(href)}" x="${540-size/2}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet" clip-path="url(#logo${y})"/><clipPath id="logo${y}"><circle cx="540" cy="${y+size/2}" r="${size/2-4}"/></clipPath>`;}
export function sceneSVG(i, logoHref, copy=defaultCopy, layer='all'){
  const c=copy[i], light=i===2||i===4, fg=light?ink:cream, accent=light?'#a47a32':gold;
  const defs=`<defs><radialGradient id="dark" cx="50%" cy="42%" r="72%"><stop stop-color="#8f261c"/><stop offset=".56" stop-color="#5a120e"/><stop offset="1" stop-color="#250d0b"/></radialGradient><radialGradient id="paper" cx="45%" cy="35%" r="80%"><stop stop-color="#fffdf6"/><stop offset="1" stop-color="#f0e0c4"/></radialGradient><radialGradient id="redBall" cx="32%" cy="23%" r="79%"><stop stop-color="#e8644e"/><stop offset=".36" stop-color="#b22416"/><stop offset=".8" stop-color="#5e100c"/><stop offset="1" stop-color="#2d0908"/></radialGradient><radialGradient id="goldBall" cx="31%" cy="25%" r="78%"><stop stop-color="#fff1bf"/><stop offset=".37" stop-color="#e4bd73"/><stop offset=".8" stop-color="#a16d24"/><stop offset="1" stop-color="#654014"/></radialGradient><linearGradient id="metal"><stop stop-color="#80551b"/><stop offset=".4" stop-color="#fff0bc"/><stop offset="1" stop-color="#9e6b26"/></linearGradient><radialGradient id="shine"><stop stop-color="#fff7dd" stop-opacity=".32"/><stop offset="1" stop-color="#fff7dd" stop-opacity="0"/></radialGradient><linearGradient id="ribbon"><stop stop-color="#5e100c"/><stop offset=".5" stop-color="#be3526"/><stop offset="1" stop-color="#6c100d"/></linearGradient></defs>`;
  let art='';
  if(i===0){art=branch(-55,100,21,1.15)+branch(1130,120,158,1.15)+branch(35,0,62,.85)+ornament(220,350,125,'goldBall')+ornament(815,405,176)+`<path d="M-90 1740 Q280 1600 580 1760 T1180 1730" fill="none" stroke="url(#ribbon)" stroke-width="76"/><path d="M-90 1700 Q280 1560 580 1720 T1180 1690" fill="none" stroke="#dcb86c" stroke-width="3"/>`;}
  else if(i===1||i===3){art=branch(-50,65,22,1)+branch(1130,1870,202,1.15)+ornament(900,244,86,'goldBall')+`<circle cx="540" cy="${i===1?920:900}" r="410" fill="none" stroke="#e4bd73" opacity=".12" stroke-width="2"/><circle cx="540" cy="${i===1?920:900}" r="430" fill="none" stroke="#e4bd73" opacity=".08" stroke-width="2"/>`;}
  else if(i===2){art=branch(-55,90,25,1.05)+branch(1130,1840,203,1.18)+ornament(850,260,118)+ornament(188,210,69,'goldBall')+`<path d="M0 1660 C250 1530 400 1810 650 1710 S1000 1570 1120 1670" stroke="url(#ribbon)" stroke-width="50" fill="none"/>`;}
  else {art=branch(-55,70,23,1)+branch(1130,1880,203,1.1)+ornament(890,255,105)+ornament(190,225,70,'goldBall');}
  const y=i===0?820:i===4?890:755, titleSize=i===0?138:i===4?93:i===3?103:108, step=i===0?145:i===4?106:121;
  const text=`<text x="540" y="${y-108}" text-anchor="middle" font-family="Lato, Arial, sans-serif" font-size="25" font-weight="700" letter-spacing="4" fill="${accent}">${esc(c.eyebrow)}</text>${lines(c.title,y,titleSize,light?red:cream,step,'Noto Serif Display, Georgia, serif',true)}${rule(y+step*(c.title.length-1)+70,accent)}${lines(c.body,y+step*(c.title.length-1)+145,i===4?36:39,fg,57)}`;
  const brand=i===0?logo(logoHref,1350,215):i===4?logo(logoHref,395,290):`<text x="540" y="1605" text-anchor="middle" fill="${accent}" font-family="Lato, Arial, sans-serif" font-size="25" font-weight="700" letter-spacing="5">SUNFLOUR BAKERY</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1080 1920" width="1080" height="1920">${defs}${layer!=='text'?`<rect width="1080" height="1920" fill="url(#${light?'paper':'dark'})"/>${specks(light)}${border(accent)}${art}`:''}${layer!=='background'?brand+text:''}</svg>`;
}
export function activeScenes(seconds, duration=45){const t=seconds*45/duration;let i=timings.findIndex((v,k)=>k>0&&t<v)-1;if(i<0)i=4;const local=t-timings[i], len=timings[i+1]-timings[i], fade=.85;const p=Math.max(0,Math.min(1,(local-(len-fade))/fade));const q=p*p*(3-2*p);const scale=1+0.035*Math.max(0,Math.min(1,local/len));return {i,next:i<4?i+1:i,blend:i<4?q:0,scale,entry:Math.min(1,t/.8),exit:Math.min(1,(45-t)/.65)};}
