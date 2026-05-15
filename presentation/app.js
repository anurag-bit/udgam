document.addEventListener('DOMContentLoaded', () => {
  const ICONS = { play: '▶', pause: '||' };

  const openingStage = document.getElementById('openingStage');
  const startOverlay = document.getElementById('startOverlay');
  const mainStartBtn = document.getElementById('mainStartBtn');
  const confettiCanvas = document.getElementById('confetti');
  const slideDeck = document.getElementById('slideDeck');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const pager = document.getElementById('pager');
  const progressBar = document.getElementById('progressBar');
  const voiceover = document.getElementById('voiceover');

  // Chronological order based on minute-to-minute plan
  const slides = [
    {
      title: 'Grand Opening / Welcome',
      kicker: '9:00 AM • Opening Sequence',
      layout: 'hero',
      image: 'assets/logo.jpeg',
      subtitle: 'UDGAM 2026 | 17th May 2026 | Auditorium',
      text: 'Uniting Demonstration & Growth in AI & ML. The grand inauguration begins with an immersive experience, setting the stage for a visionary event.',
      bullets: ['Event Convenor: Ms. Swati Sharma', 'Co-Convenor: Dr. Namrata Kumari', 'Theme: Innovation, Leadership & Emerging Intelligence'],
      audio: 'assets/audio/slide_0.mp3',
    },
    {
      title: 'Welcome & Opening Remarks',
      kicker: '9:05 AM • Welcome Note',
      layout: 'two-col',
      text: 'The anchors welcome the gathering, set the tone with a quote, and introduce the theme of the day before the formal proceedings begin.',
      bullets: ['Audience seated', 'House lights dim slightly', 'Anchors take position'],
      audio: 'assets/audio/slide_1.mp3',
    },
    {
      title: 'Saraswati Vandana',
      kicker: '9:15 AM • Cultural Invocation',
      layout: 'media',
      image: 'assets/logo.jpeg',
      text: 'A graceful invocation by students marks the beginning of the programme with devotion and tradition.',
      bullets: ['Scheduled around 9:15 AM', 'Approx. 5 minutes', 'Sets an auspicious tone'],
      audio: 'assets/audio/slide_2.mp3',
    },
    {
      title: 'Dignitaries Welcomed & Tracks Open',
      kicker: '9:30 AM • Main & Parallel Events',
      layout: 'grid',
      text: 'The dignitaries are welcomed on the dais, while the PRISM Exhibition and Expert Talk kick off in parallel.',
      cards: [
        { label: 'Dignitaries on Dais', caption: 'Floral felicitation in main hall' },
        { label: 'PRISM Exhibition', caption: 'Jury begins rounds' },
        { label: 'Expert Talk Begins', caption: 'Mr. Dhruv Govil, CEO & Founder, Pinaki IT Consultants' },
      ],
      audio: 'assets/audio/slide_3.mp3',
    },
    {
      title: 'Welcome Address',
      kicker: '9:35 AM • Academic Context',
      layout: 'two-col',
      text: 'Prof. (Dr.) Harish Kumar GR, Dean SCSE, delivers the welcome address and frames the academic context of the student society.',
      bullets: ['School of Computer Science & Engineering', 'Galgotias University', 'Formal welcome address'],
      audio: 'assets/audio/slide_4.mp3',
    },
    {
      title: 'Keynote & VC Address',
      kicker: '9:45 AM • Leadership Insights',
      layout: 'split',
      cards: [
        { label: 'Dr. Avadhesh Kumar', caption: 'Keynote address • 9:45 AM' },
        { label: 'Dr. K. Mallikharjuna Babu', caption: 'Vice Chancellor address • 9:50 AM' },
      ],
      text: 'Two leadership addresses bring momentum to the programme and reinforce the vision behind the event.',
      audio: 'assets/audio/slide_5.mp3',
    },
    {
      title: 'Chief Guest Address',
      kicker: '9:55 AM • Special Address',
      layout: 'two-col',
      text: 'Dr. Anil Kumar Goswami, Former Scientist F / Additional Director, DRDO, shares his expertise in management, analytics, AI, and research.',
      bullets: ['University of Delhi faculty member', 'Former DRDO Scientist F', 'Expert in OB-HR, Analytics, AI/ML'],
      audio: 'assets/audio/slide_6.mp3',
    },
    {
      title: 'AIML MedhaSphere Inauguration',
      kicker: '10:00 AM • Wing Vision Address',
      layout: 'grid',
      text: 'Faculty coordinators present the vision for the society and the wing leads introduce the teams one by one.',
      cards: [
        { label: 'Wing 1', caption: 'Research Society AIML • Head: Mr. Salman Khursheed Ahmad' },
        { label: 'Wing 2', caption: 'Student cohort from the wing 2 roster' },
        { label: 'Wing 3', caption: 'Student roster: Himal Sah, Gatla Shweta, Lakshya Nailwal, Kriteeka Teotia' },
        { label: 'Wing 4', caption: 'Hack Arena • Head: Dr. Indu Malik' },
      ],
      audio: 'assets/audio/slide_7.mp3',
    },
    {
      title: 'Badge Presentation Ceremony',
      kicker: '10:15 AM • Recognition Moment',
      layout: 'two-col',
      text: 'The Chief Guest presents society badges and sashes to the dedicated members, marking the formal launch of responsibilities.',
      bullets: ['Chief Guest performs the honors', 'Society badges and sashes', 'Approx. 5 minutes'],
      audio: 'assets/audio/slide_8.mp3',
    },
    {
      title: 'QR Code Launch & Group Photo',
      kicker: '10:20 AM • Social Reveal',
      layout: 'split',
      cards: [
        { label: 'QR Launch (10:20 AM)', caption: 'MedhaSphere social handles are revealed' },
        { label: 'Group Photograph (10:25 AM)', caption: 'Faculty, guests, and student body on stage' },
      ],
      text: 'The social media launch is paired with a commemorative group photograph for the full stage presence.',
      audio: 'assets/audio/slide_9.mp3',
    },
    {
      title: 'Newsletter Launch & Recognition',
      kicker: '10:30 AM • E-Release',
      layout: 'two-col',
      text: 'The student editor presents the newsletter pitch and the Chief Guest formally e-releases the digital copy. The editorial team is recognized at 10:45 AM.',
      bullets: ['Student Editor Pitch (10:30 AM)', 'Digital copy e-released', 'Certificates to editorial team (10:45 AM)'],
      audio: 'assets/audio/slide_10.mp3',
    },
    {
      title: 'Q&A & Speaker Felicitation',
      kicker: '10:45 AM • Parallel Track Conclusion',
      layout: 'split',
      cards: [
        { label: 'Q&A Session', caption: 'Open floor with Mr. Dhruv Govil' },
        { label: 'Speaker Felicitation (10:55 AM)', caption: 'Memento + Certificate of Honour' },
      ],
      text: 'The audience engages in a live Q&A with the expert speaker, followed by felicitation in appreciation of his valuable time.',
      audio: 'assets/audio/slide_11.mp3',
    },
    {
      title: 'PRISM Results & Prize Distribution',
      kicker: '11:00 AM • Awards Segment',
      layout: 'grid',
      text: 'The jury evaluation concludes, winners are announced, and the prize distribution ceremony celebrates the participating teams.',
      cards: [
        { label: 'Results Announced', caption: '11:00 AM' },
        { label: 'Prize Distribution', caption: '11:05 AM' },
        { label: 'Mementos', caption: 'For runners-up and winners' },
        { label: 'E-Certificates', caption: 'To all participants' },
      ],
      audio: 'assets/audio/slide_12.mp3',
    },
    {
      title: 'Vote of Thanks / Closing',
      kicker: '11:15 AM • Formal Conclusion',
      layout: 'hero',
      subtitle: 'Closing at 11:30 AM • Lunch at 1:00 PM',
      text: 'The Associate Dean gives the vote of thanks, formally concluding the event and inviting everyone to the networking lunch.',
      bullets: ['Thanks to dignitaries, faculty, students, and guests', 'Formal conclusion of UDGAM 2026', 'Networking lunch at 1:00 PM'],
      audio: 'assets/audio/slide_13.mp3',
    },
  ];

  let currentIndex = 0;
  let autoPlay = false;
  
  function escapeHtml(value) {
    return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderSlides() {
    slideDeck.innerHTML = slides.map((slide, index) => {
      const bullets = slide.bullets?.length ? `<ul class="bullet-list">${slide.bullets.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : '';
      const cards = slide.cards?.length ? `<div class="mini-grid">${slide.cards.map(card => `<div class="mini-card"><strong>${escapeHtml(card.label)}</strong><span>${escapeHtml(card.caption)}</span></div>`).join('')}</div>` : '';
      const media = slide.image ? `<div class="media-frame"><img src="${slide.image}" alt="Slide Media" onerror="this.style.display='none'" /></div>` : '';

      return `
        <article class="slide" id="slide-${index}">
          <div class="slide-card slide-card--${slide.layout}">
            <span class="slide-kicker">${escapeHtml(slide.kicker)}</span>
            <h2>${escapeHtml(slide.title)}</h2>
            ${slide.subtitle ? `<div class="slide-subtitle">${escapeHtml(slide.subtitle)}</div>` : ''}
            <div class="slide-body">
              ${media}
              <div class="slide-copy">
                <p>${escapeHtml(slide.text)}</p>
                ${bullets}
                ${cards}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function updateProgress() {
    pager.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    progressBar.style.width = `${((currentIndex + 1) / slides.length) * 100}%`;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === slides.length - 1;
  }

  function setSlide(index) {
    currentIndex = Math.max(0, Math.min(index, slides.length - 1));
    const allSlides = document.querySelectorAll('.slide');
    
    // Hard toggle to avoid any ghosting
    allSlides.forEach((slide, idx) => {
      if (idx === currentIndex) {
        slide.classList.add('is-active');
        slide.style.opacity = '1';
        slide.style.visibility = 'visible';
        slide.style.zIndex = '10';
      } else {
        slide.classList.remove('is-active');
        slide.style.opacity = '0';
        slide.style.visibility = 'hidden';
        slide.style.zIndex = '1';
      }
    });
    updateProgress();
    playCurrentAudio();
    if (typeof broadcastState === 'function') broadcastState();
  }

  function playCurrentAudio() {
    if (!autoPlay) return;
    const slide = slides[currentIndex];
    voiceover.src = slide.audio + '?v=' + new Date().getTime();
    const playPromise = voiceover.play();
    if (playPromise) {
      playPromise.catch(e => console.warn("Audio blocked:", e));
    }
    playPauseBtn.textContent = ICONS.pause;
  }

  function toggleAudio() {
    if (voiceover.paused) {
      autoPlay = true;
      playCurrentAudio();
    } else {
      voiceover.pause();
      autoPlay = false;
      playPauseBtn.textContent = ICONS.play;
    }
    if (typeof broadcastState === 'function') broadcastState();
  }

  // Event Listeners
  mainStartBtn.addEventListener('click', () => {
    openingStage.classList.add('is-open');
    startOverlay.style.opacity = '0';
    burstConfetti();
    autoPlay = true;
    
    setTimeout(() => {
      openingStage.classList.add('is-hidden');
      setSlide(0);
    }, 1500); // Wait for curtain animation
  });

  prevBtn.addEventListener('click', () => { autoPlay = true; setSlide(currentIndex - 1); });
  nextBtn.addEventListener('click', () => { autoPlay = true; setSlide(currentIndex + 1); });
  playPauseBtn.addEventListener('click', toggleAudio);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === 'ArrowRight' || e.key === ' ') nextBtn.click();
  });

  voiceover.addEventListener('ended', () => {
    if (autoPlay && currentIndex < slides.length - 1) {
      setTimeout(() => setSlide(currentIndex + 1), 500);
    } else {
      playPauseBtn.textContent = ICONS.play;
      autoPlay = false;
      if (typeof broadcastState === 'function') broadcastState();
    }
  });

  // Presentation Broadcast Channel
  const channel = new BroadcastChannel('presentation_channel');
  
  function broadcastState() {
    channel.postMessage({ state: { currentIndex, autoPlay, paused: voiceover.paused } });
  }

  channel.onmessage = (event) => {
    const data = event.data;
    if (!data) return;
    
    switch (data.command) {
      case 'goto':
        autoPlay = true;
        setSlide(data.value);
        break;
      case 'start':
        mainStartBtn.click();
        break;
      case 'prev':
        if (currentIndex > 0) { autoPlay = true; setSlide(currentIndex - 1); }
        break;
      case 'next':
        if (currentIndex < slides.length - 1) { autoPlay = true; setSlide(currentIndex + 1); }
        break;
      case 'toggle_audio':
        toggleAudio();
        break;
      case 'request_state':
        broadcastState();
        break;
    }
  };

  // Init
  renderSlides();
  updateProgress();

  function burstConfetti() {
    if (!confettiCanvas) return;
    const ctx = confettiCanvas.getContext('2d');
    const rect = confettiCanvas.getBoundingClientRect();
    confettiCanvas.width = rect.width;
    confettiCanvas.height = rect.height;
    
    const particles = Array.from({ length: 150 }, () => ({
      x: rect.width / 2, y: rect.height / 2,
      vx: (Math.random() - 0.5) * 20, vy: -Math.random() * 15 - 5,
      size: Math.random() * 10 + 5,
      color: ['#FA6781', '#FFC94D', '#59B292'][Math.floor(Math.random() * 3)],
      life: 100 + Math.random() * 50
    }));

    function tick() {
      ctx.clearRect(0, 0, rect.width, rect.height);
      particles.forEach((p, i) => {
        p.vy += 0.5; p.x += p.vx; p.y += p.vy; p.life--;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        if (p.life <= 0 || p.y > rect.height) particles.splice(i, 1);
      });
      if (particles.length > 0) requestAnimationFrame(tick);
    }
    tick();
  }
});
