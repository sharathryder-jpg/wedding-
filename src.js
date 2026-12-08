import './style.css';
import { inject } from '@vercel/analytics';

// Initialize Vercel Web Analytics
inject();

const details = {
  bride: 'Gogineni Sai Varsha Chowdary',
  groom: 'Surapaneni Naga Venkata Sairam',
  shortBride: 'Sai Varsha',
  shortGroom: 'Naga Venkata Sairam',
  date: 'Thursday, 25th February 2027',
  muhurtham: '12:18 AM (night) · Vrischika Lagnam',
  venue: 'Amaravathi Banquet Hall',
  address: 'Near Chintalkunta Checkpost, L.B. Nagar, Hyderabad – 500074',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Amaravathi+Banquet+Hall+Near+Chintalkunta+Checkpost+LB+Nagar+Hyderabad+500074',
  parentsBride: 'Invited by Sri Gogineni Venkateswara Rao & Smt. Venkata Sujatha',
  parentsGroom: 'Only son of Sri Surapaneni Gopala Krishna Prasad & Smt. Nirmala, Hyderabad',
  hosts: 'Sri Gogineni Venkateswara Rao · Smt. Venkata Sujatha',
  compliments: 'Sri N. Surendra Babu · Smt. Girija · Gogineni Family · Near & Dear',
  events: [
    { name: 'Wedding Reception & Dinner', telugu: 'రిసెప్షన్ & విందు', date: 'Thursday, 25th February 2027', time: '7:30 PM onwards', note: 'Join us for an evening of celebration, dinner and blessings.' },
    { name: 'Sumuhurtham', telugu: 'శుభ ముహూర్తం', date: 'Thursday, 25th February 2027', time: '12:18 AM · Vrischika Lagnam', note: 'The auspicious wedding ceremony of Sai Varsha & Naga Venkata Sairam.' }
  ]
};

const ornament = `<svg viewBox="0 0 220 60" aria-hidden="true"><path d="M4 30 Q55 -4 110 30 Q165 64 216 30 M28 30 Q68 10 110 30 Q152 50 192 30" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="110" cy="30" r="5" fill="currentColor"/><path d="M110 8 L116 24 L110 30 L104 24Z M110 52 L116 36 L110 30 L104 36Z" fill="currentColor"/></svg>`;
document.querySelector('#app').innerHTML = `
  <header class="topbar"><a class="brand" href="#home">S <span>✦</span> S</a><nav><a href="#invitation">Invitation</a><a href="#events">Events</a><a href="#gallery">Gallery</a><a href="#venue">Venue</a></nav><button id="musicBtn" class="music-btn" aria-label="Toggle instrumental music">♫ <span>Music off</span></button></header>
  <main>
    <section class="hero" id="home">
      <div class="stars"></div><div class="arch arch-one"></div><div class="arch arch-two"></div>
      <div class="hero-content">
        <p class="eyebrow">॥ శ్రీ గణేశాయ నమః ॥</p>
        <div class="top-flourish">${ornament}</div>
        <p class="eyebrow">TOGETHER WITH THEIR FAMILIES</p>
        <h1><span>${details.shortBride}</span><i>&</i><span>${details.shortGroom}</span></h1>
        <p class="telugu hero-telugu">శుభ వివాహ ఆహ్వానం</p>
        <div class="gold-line"></div>
        <p class="hero-date">${details.date}</p>
        <button class="open-btn" id="openInvite"><span>✧</span> OPEN INVITATION <span>✧</span></button>
        <p class="scroll-hint">A celebration of love, family & forever</p>
      </div>
      <div class="door door-left"></div><div class="door door-right"></div>
      <div class="corner corner-tl"></div><div class="corner corner-tr"></div><div class="corner corner-bl"></div><div class="corner corner-br"></div>
    </section>

    <section class="intro section" id="invitation">
      <p class="eyebrow">WITH THE BLESSINGS OF OUR ELDERS</p><div class="flourish">${ornament}</div>
      <h2>Two hearts. One beautiful beginning.</h2>
      <p class="telugu">మీ అమూల్యమైన ఆశీస్సులతో మా వివాహ వేడుకకు విచ్చేసి మమ్మల్ని ఆశీర్వదించవలసిందిగా మనస్ఫూర్తిగా ఆహ్వానిస్తున్నాము.</p>
      <p class="body-copy">With immense joy, we solicit your gracious presence with family and friends on the auspicious occasion of the marriage of our daughter.</p>
      <figure class="couple-feature">
        <img src="/couple-feature.jpeg" alt="Bride and groom together in their wedding outfits" />
        <figcaption>THE BEGINNING OF FOREVER</figcaption>
      </figure>
      <div class="names-card">
        <div><small>THE BRIDE</small><h3>${details.bride}</h3><p>${details.parentsBride}</p></div>
        <div class="ampersand">&</div>
        <div><small>THE GROOM</small><h3>${details.groom}</h3><p>${details.parentsGroom}</p></div>
      </div>
      <p class="blessing">Your presence will make our celebration complete.</p>
      <p class="host-line">INVITED BY<br><strong>${details.hosts}</strong></p>
    </section>

    <section class="countdown section">
      <p class="eyebrow">THE COUNTDOWN TO FOREVER</p><h2>Our special day</h2>
      <div class="timer" id="timer"><div><b>—</b><span>Days</span></div><div><b>—</b><span>Hours</span></div><div><b>—</b><span>Minutes</span></div><div><b>—</b><span>Seconds</span></div></div>
      <p class="small-note">Until the auspicious moment · 25 February 2027 · 12:18 AM</p>
    </section>

    <section class="events section" id="events">
      <p class="eyebrow">CELEBRATIONS & CEREMONIES</p><h2>Wedding festivities</h2><p class="telugu">మా ఆనంద వేడుకలు</p>
      <div class="event-grid">${details.events.map((e,i)=>`<article class="event-card"><div class="event-number">0${i+1}</div><h3>${e.name}</h3><p class="telugu">${e.telugu}</p><div class="event-rule"></div><p class="event-date">${e.date}</p><p>${e.time}</p><p class="event-note">${e.note}</p></article>`).join('')}</div>
    </section>

    <section class="gallery section" id="gallery">
      <p class="eyebrow">A FEW MOMENTS, A LIFETIME OF MEMORIES</p><h2>Our moments</h2><p class="gallery-help">Replace these sample panels with your engagement and couple photographs.</p>
      <div class="photo-grid">
        <div class="photo photo-large photo-supplied"><img src="/couple-feature.jpeg" alt="Sai Varsha and Sai Ram together" /><small>Our story begins</small></div>
        <div class="photo photo-tall photo-supplied"><img src="/couple-gallery-2.webp" alt="Sai Varsha and Naga Venkata Sairam seated together" /><small>A moment to remember</small></div>
        <div class="photo photo-supplied"><img src="/couple-gallery-3.webp" alt="Sai Varsha and Naga Venkata Sairam together" /><small>With love</small></div>
        <div class="photo"><span>PHOTO 04</span><small>Add another memory</small></div>
      </div>
    </section>

    <section class="venue section" id="venue">
      <p class="eyebrow">WE WOULD LOVE TO SEE YOU</p><h2>Join us for the celebration</h2>
      <div class="venue-panel"><div class="venue-icon">⌖</div><h3>${details.venue}</h3><p>${details.address}</p><p class="venue-date">Wedding: ${details.date}<br>${details.muhurtham}<br>Reception & Dinner: 7:30 PM onwards</p><a class="map-btn" href="${details.mapUrl}" target="_blank" rel="noreferrer">GET DIRECTIONS ↗</a></div>
    </section>

    <section class="closing section">
      <div class="flourish">${ornament}</div><p class="eyebrow">YOUR PRESENCE IS OUR PRESENT</p>
      <h2>With love,<br><em>${details.shortBride} & ${details.shortGroom}</em></h2>
      <p class="telugu">మీ రాక కోసం ఎదురుచూస్తూ…</p>
      <p class="host-line">WITH BEST COMPLIMENTS FROM<br><strong>${details.compliments}</strong></p>
      <button class="share-btn" id="shareBtn">SHARE INVITATION ↗</button>
    </section>
  </main>
  <footer>MADE WITH LOVE · ${details.shortBride} & ${details.shortGroom}</footer>
`;

document.getElementById('openInvite').addEventListener('click', () => {
  document.querySelector('.hero').classList.add('opened');
  document.getElementById('invitation').scrollIntoView({behavior:'smooth'});
});

let audioCtx, playing = false, oscillators = [];
function startAmbient() {
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  const notes = [261.63, 329.63, 392.00, 523.25];
  notes.forEach((freq, i) => {
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = 'sine'; osc.frequency.value = freq;
    gain.gain.value = 0.012 / (i + 1);
    osc.connect(gain); gain.connect(audioCtx.destination); osc.start();
    oscillators.push(osc);
  });
}
document.getElementById('musicBtn').addEventListener('click', async () => {
  const btn = document.getElementById('musicBtn');
  if (!playing) { startAmbient(); if(audioCtx.state === 'suspended') await audioCtx.resume(); playing = true; btn.innerHTML = '♫ <span>Music on</span>'; }
  else { oscillators.forEach(o => { try{o.stop()}catch(e){} }); oscillators=[]; playing=false; btn.innerHTML='♫ <span>Music off</span>'; }
});

document.getElementById('shareBtn').addEventListener('click', async () => {
  const text = `You're invited to celebrate the wedding of ${details.bride} & ${details.groom}! ${location.href}`;
  if (navigator.share) { try { await navigator.share({title:'Wedding Invitation', text, url:location.href}); } catch(e){} }
  else if (navigator.clipboard) { await navigator.clipboard.writeText(text); alert('Invitation link copied. Share it on WhatsApp!'); }
  else { prompt('Copy your invitation link:', location.href); }
});

// Set weddingISO in YYYY-MM-DDTHH:MM:SS format in this file to activate countdown.
const weddingISO = '2027-02-25T00:18:00+05:30';
if (weddingISO) {
  const update = () => {
    const diff = new Date(weddingISO).getTime() - Date.now();
    const values = diff > 0 ? [Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60] : [0,0,0,0];
    document.getElementById('timer').innerHTML = values.map((v,i)=>`<div><b>${String(v).padStart(2,'0')}</b><span>${['Days','Hours','Minutes','Seconds'][i]}</span></div>`).join('');
  };
  update(); setInterval(update,1000);
}