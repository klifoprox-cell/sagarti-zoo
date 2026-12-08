const A = 'assets/';
const colorReveal = document.querySelector('.color-reveal');
function revealColor(event) {
  const bounds = colorReveal.getBoundingClientRect();
  colorReveal.style.setProperty('--reveal-x', `${event.clientX - bounds.left}px`);
  colorReveal.style.setProperty('--reveal-y', `${event.clientY - bounds.top}px`);
  colorReveal.classList.add('is-revealing');
}
colorReveal.addEventListener('pointermove', revealColor);
colorReveal.addEventListener('pointerdown', revealColor);
colorReveal.addEventListener('pointerleave', () => colorReveal.classList.remove('is-revealing'));
colorReveal.addEventListener('pointercancel', () => colorReveal.classList.remove('is-revealing'));
colorReveal.addEventListener('focus', () => {
  colorReveal.style.setProperty('--reveal-x', '50%');
  colorReveal.style.setProperty('--reveal-y', '50%');
  colorReveal.classList.add('is-revealing');
});
colorReveal.addEventListener('blur', () => colorReveal.classList.remove('is-revealing'));
const characters = [
  {name:'Овечка Молли',article:'Zo.Ar.Ovc.Wt',size:'16 × 23 × 12,5',price:'20 000 ₽',image:'ram-ivory',story:'Мечтательница на шезлонге. Любит солнце, шляпы, музыку и красоту во всех её проявлениях. Иногда лучший план — немного повитать в облаках.',sketch:'molly-borisovich.jpg',position:'right'},
  {name:'Баран Борисович',article:'Zo.Ar.Bar.Bl',size:'16 × 23 × 12,5',price:'25 000 ₽',image:'ram-black',story:'Байкер с большим сердцем. Бунтарь и романтик, который обожает дорогу и приключения, но всегда возвращается домой.',sketch:'molly-borisovich.jpg',position:'left'},
  {name:'Бегемот Ипполит',article:'Zo.Ar.Hip.Ye',size:'25,5 × 19 × 14',price:'30 000 ₽',image:'hippo-yellow',story:'Уютный интроверт. Любит чай, The Beatles и спокойные утра. Тёплый, немного застенчивый и очень обаятельный.',sketch:'ippolit.jpg',position:'center'},
  {name:'Жираф Ладоша',article:'Zo.Ar.Gir.Ye',size:'21,5 × 16,5 × 50',price:'40 000 ₽',image:'giraffe-yellow',story:'Интеллигент и эстет. Любит классическую музыку, старый рок и гольф. Если думать — то красиво. Если молчать — то с удовольствием.',sketch:'ladosha-natali-original-v2.jpg',position:'right'},
  {name:'Черепашка Натали',article:'Zo.Ar.Che.Gr',size:'24 × 17 × 9',price:'25 000 ₽',image:'turtle-green',story:'Всегда в движении. Собирает новости и впечатления, следит за модой и несётся по жизни на велосипеде.',sketch:'ladosha-natali-original-v2.jpg',position:'left'},
  {name:'Носорог Нестер',article:'Zo.Ar.Rhi.Bl',size:'25 × 14,5 × 13',price:'35 000 ₽',image:'rhino-black',story:'Деловой, собранный, с хорошим чувством юмора. Днём — переговоры, вечером — спортзал. Спокойная сила и достоинство.',sketch:'nester.jpg',position:'left'}
];
const groups = [
  {title:'Молли и Борисович',caption:'Ручки — Борисовичу. Красоту — Молли.',tiles:[['photo','gallery/borisovich-black-pens-white-v2.png','Борисович'],['sketch','sketches/molly-borisovich.jpg','Авторский эскиз Молли и Борисовича'],['photo','gallery/molly-cream-white-v2.png','Молли'],['film','videos/clip-01.mp4','Борисович в дороге','posters/clip-01.jpg'],['photo','gallery/borisovich-macro-original.jpg','Борисович крупным планом'],['film','videos/clip-05.mp4','Отпуск Молли','posters/clip-05.jpg']]},
  {title:'Ладоша и Натали',caption:'Цветы — Ладоше. Ключи — Натали.',tiles:[['photo','gallery/ladosha-flowers-white-v1.png','Ладоша'],['sketch','sketches/ladosha-natali-original-v2.jpg','Авторский эскиз Ладоши и Натали'],['photo','gallery/natali-keys-white-v1.png','Натали'],['film','videos/clip-03.mp4','Прогулка вдвоём','posters/clip-03.jpg'],['photo','gallery/ladosha-macro-white-v1.png','Ладоша крупным планом'],['film','videos/clip-04.mp4','Натали в движении','posters/clip-04.jpg']]},
  {title:'Ипполит и Нестер',caption:'Сладости — Ипполиту. Важные контакты — Нестеру.',tiles:[['photo','gallery/ippolit-sweets-white-v3.png','Ипполит'],['film','videos/clip-02.mp4','Спокойное утро Ипполита','posters/clip-02.jpg'],['photo','gallery/nester-business-cards-white-v2.png','Нестер'],['photo','gallery/nester-macro-original.jpg','Нестер крупным планом'],['photo','gallery/ippolit-macro-white-v1.png','Ипполит крупным планом'],['film','videos/clip-11.mp4','День Нестера','posters/clip-11.jpg']]}
];
const sketchCrops = {"ram-ivory":{"width":1600,"height":1131,"viewBox":"780 300 770 710","clip":"920,300 1550,300 1550,1010 780,1010 780,610 920,610"},"ram-black":{"width":1600,"height":1131,"viewBox":"50 60 850 650","clip":"50,60 900,60 900,590 790,590 790,710 50,710"},"hippo-yellow":{"width":1600,"height":1131,"viewBox":"330 180 920 840"},"giraffe-yellow":{"width":9137,"height":8185,"viewBox":"4200 80 4400 7600"},"turtle-green":{"width":9137,"height":8185,"viewBox":"550 4470 3550 3250"},"rhino-black":{"width":1600,"height":1131,"viewBox":"130 40 720 760"}};
function passportSketch(c,i){const s=sketchCrops[c.image],box=s.viewBox.split(" ");return `<svg viewBox="${s.viewBox}" role="img" aria-label="Авторский эскиз: ${escapeHTML(c.name)}"><defs><clipPath id="sketch-${i}">${s.clip?`<polygon points="${s.clip}"/>`:`<rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}"/>`}</clipPath></defs><image href="${A}sketches/${c.sketch}" width="${s.width}" height="${s.height}" clip-path="url(#sketch-${i})"/></svg>`;}
const escapeHTML = text => String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
document.querySelector('#cards').innerHTML = characters.map((c,i) => `<article class="card" data-card="${i}"><div class="card-turn"><div class="card-face card-front"><button class="card-image flip" aria-label="История персонажа: ${escapeHTML(c.name)}"><img src="${A}cards/${c.image}-4x5-v1.jpg" alt="${escapeHTML(c.name)}" loading="lazy"></button><div class="card-copy"><h3><button class="card-name flip" type="button">${escapeHTML(c.name)}</button></h3><small>Артикул: ${c.article}</small><small>Размер: ${c.size} см</small><button class="story flip">Узнать историю ↻</button><div class="card-price"><strong>${c.price}</strong></div></div></div><div class="card-face card-back" inert><div class="passport-head"><span>Паспорт персонажа</span><small>${c.article}</small></div><h3>${escapeHTML(c.name)}</h3><div class="passport-portrait">${passportSketch(c,i)}</div><p>${escapeHTML(c.story)}</p><button class="unflip">К фотографии ↩</button></div></div></article>`).join('');
document.querySelectorAll('.card').forEach(card => {
  const front=card.querySelector('.card-front'),back=card.querySelector('.card-back');
  function flip(state){card.classList.toggle('flipped',state);front.inert=state;back.inert=!state;(state?back.querySelector('.unflip'):front.querySelector('.flip')).focus({preventScroll:true});}
  card.addEventListener('click',()=>flip(!card.classList.contains('flipped')));
});
document.querySelector('#galleries').innerHTML=groups.map((group,i)=>`<section class="gallery-group" id="gallery-${i+1}"><h3>${group.title}</h3><p>${group.caption}</p><div class="mosaic" data-count="${group.tiles.length}" data-group="${i}">${group.tiles.map(tile=>tile[0]==='film'?`<div class="tile film"><video muted loop playsinline preload="none" poster="${A+tile[3]}" aria-label="${tile[2]}"><source src="${A+tile[1]}" type="video/mp4"></video></div>`:`<button class="tile photo ${tile[0]}${tile[2].includes('крупным')?' macro':''}" data-image="${A+tile[1]}" data-alt="${tile[2]}"><img src="${A+tile[1]}" alt="${tile[2]}" loading="lazy">${tile[0]==='photo' && !tile[2].includes('крупным')?`<span>${tile[2]}</span>`:''}</button>`).join('')}</div></section>`).join('');
const videos=document.querySelectorAll('video');
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting&&!matchMedia('(prefers-reduced-motion: reduce)').matches)entry.target.play().catch(()=>{});else entry.target.pause();}),{threshold:.12});
videos.forEach(video=>observer.observe(video));
const lightbox=document.querySelector('#lightbox'),lightboxImage=document.querySelector('#lightbox-image');
const lightboxRegion=document.createElementNS('http://www.w3.org/2000/svg','svg');lightboxRegion.id='lightbox-region';lightboxRegion.hidden=true;lightboxRegion.setAttribute('hidden','');lightboxRegion.setAttribute('role','img');lightboxImage.after(lightboxRegion);
lightbox.addEventListener('close',()=>{document.body.style.overflow='';});
const photos=[...document.querySelectorAll('.photo[data-image]')];let current=0;
function show(index){current=(index+photos.length)%photos.length;const button=photos[current];lightboxImage.src=button.dataset.image;lightboxImage.alt=button.dataset.alt;lightboxImage.classList.toggle('lightbox-process',button.dataset.monochrome==='true');const region=button.dataset.region;lightboxImage.hidden=!!region;lightboxRegion.toggleAttribute('hidden',!region);if(region){lightboxRegion.setAttribute('viewBox',region);lightboxRegion.setAttribute('aria-label',button.dataset.alt);lightboxRegion.setAttribute('class','lightbox-process');const [x,y,w,h]=region.split(' ');lightboxRegion.innerHTML='<defs><clipPath id="drawing-region"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/></clipPath></defs><image href="'+button.dataset.image+'" width="2305" height="1421" clip-path="url(#drawing-region)"/>';}document.querySelector('#lightbox-caption').textContent=button.dataset.alt;document.querySelector('#lightbox-counter').textContent=`${current+1} / ${photos.length}`;if(!lightbox.open){document.body.style.overflow="hidden";lightbox.showModal();}}
photos.forEach((button,index)=>button.addEventListener('click',()=>show(index)));
document.querySelector('#lightbox-close').addEventListener('click',()=>lightbox.close());
document.querySelector('#lightbox-prev').addEventListener('click',()=>show(current-1));
document.querySelector('#lightbox-next').addEventListener('click',()=>show(current+1));
lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close();});
lightbox.addEventListener('keydown',event=>{if(event.key==='ArrowRight')show(current+1);if(event.key==='ArrowLeft')show(current-1);});
