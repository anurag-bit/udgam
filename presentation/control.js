const channel = new BroadcastChannel('presentation_channel');

const slides = [
  { kicker: '9:00 AM • Opening Sequence', title: 'Grand Opening / Welcome' },
  { kicker: '9:05 AM • Welcome Note', title: 'Welcome & Opening Remarks' },
  { kicker: '9:15 AM • Cultural Invocation', title: 'Saraswati Vandana' },
  { kicker: '9:30 AM • Main & Parallel Events', title: 'Dignitaries Welcomed & Tracks Open' },
  { kicker: '9:35 AM • Academic Context', title: 'Welcome Address' },
  { kicker: '9:45 AM • Leadership Insights', title: 'Keynote & VC Address' },
  { kicker: '9:55 AM • Special Address', title: 'Chief Guest Address' },
  { kicker: '10:00 AM • Wing Vision Address', title: 'AIML MedhaSphere Inauguration' },
  { kicker: '10:15 AM • Recognition Moment', title: 'Badge Presentation Ceremony' },
  { kicker: '10:20 AM • Social Reveal', title: 'QR Code Launch & Group Photo' },
  { kicker: '10:30 AM • E-Release', title: 'Newsletter Launch & Recognition' },
  { kicker: '10:45 AM • Parallel Track Conclusion', title: 'Q&A & Speaker Felicitation' },
  { kicker: '11:00 AM • Awards Segment', title: 'PRISM Results & Prize Distribution' },
  { kicker: '11:15 AM • Formal Conclusion', title: 'Vote of Thanks / Closing' }
];

const slidesList = document.getElementById('slidesList');
let currentActiveIndex = -1;

function renderSlides() {
  slidesList.innerHTML = slides.map((slide, index) => `
    <div class="slide-item" id="slide-item-${index}">
      <div class="slide-info">
        <span class="slide-kicker">Slide ${index + 1} | ${slide.kicker}</span>
        <span class="slide-title">${slide.title}</span>
      </div>
      <div class="slide-actions">
        <button class="btn-secondary" onclick="gotoSlide(${index})">Go to Slide</button>
      </div>
    </div>
  `).join('');
}

function updateActiveSlide(index) {
  if (currentActiveIndex >= 0) {
    const oldItem = document.getElementById(`slide-item-${currentActiveIndex}`);
    if (oldItem) oldItem.classList.remove('active');
  }
  currentActiveIndex = index;
  const newItem = document.getElementById(`slide-item-${currentActiveIndex}`);
  if (newItem) newItem.classList.add('active');
}

// Control functions
function gotoSlide(index) {
  channel.postMessage({ command: 'goto', value: index });
}

document.getElementById('btnStartEvent').addEventListener('click', () => {
  channel.postMessage({ command: 'start' });
});

document.getElementById('btnPrev').addEventListener('click', () => {
  channel.postMessage({ command: 'prev' });
});

document.getElementById('btnNext').addEventListener('click', () => {
  channel.postMessage({ command: 'next' });
});

document.getElementById('btnPlayPause').addEventListener('click', () => {
  channel.postMessage({ command: 'toggle_audio' });
});

// Listen to presentation state updates
channel.onmessage = (event) => {
  if (event.data && event.data.state) {
    updateActiveSlide(event.data.state.currentIndex);
  }
};

renderSlides();

// Ask presentation for initial state
channel.postMessage({ command: 'request_state' });
