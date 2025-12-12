// Data for demo (you can expand)
const destinations = [
  {
    id: 'zanzibar',
    name: 'Zanzibar',
    type: 'Beach',
    short: 'White sandy beaches, spice islands & culture.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=70',
    best: 'June - October',
    highlights: 'Beaches, Snorkeling, Stone Town',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60',
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=60',
      'https://images.pexels.com/photos/13675821/pexels-photo-13675821.png?auto=compress&cs=tinysrgb&dpr=2&h=800&w=800',
    ],
    desc: 'Zanzibar is famous for its powdery beaches, turquoise water and Stone Town — a historic trade port with rich culture and spices.'
  },
  {
    id: 'arusha',
    name: 'Arusha',
    type: 'Safari',
    short: 'Gateway to safaris & Mount Meru adventures.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=70',
    best: 'June - October',
    highlights: 'Safari, National parks, Hiking',
    gallery: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60',
      'https://images.pexels.com/photos/28708299/pexels-photo-28708299.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=800',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
    ],
    desc: 'Arusha is the safari capital offering easy access to the Serengeti, Ngorongoro and many parks; great for wildlife and culture.'
  },
  {
    id: 'paris',
    name: 'Paris',
    type: 'City',
    short: 'Art, food and iconic landmarks.',
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=70',
    best: 'April - June, September - October',
    highlights: 'Museums, Cafes, Landmarks',
    gallery: [
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=60',
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=60',
      'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=60',
    ],
    desc: 'Paris — the city of lights, known for the Eiffel Tower, museums and culinary delights.'
  },
  {
    id: 'cape-town',
    name: 'Cape Town',
    type: 'Beach',
    short: 'Mountains, wine & stunning coastline.',
    image: 'https://images.pexels.com/photos/4253928/pexels-photo-4253928.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=1200',
    best: 'November - March',
    highlights: 'Beaches, Table Mountain, Wine tours',
    gallery: [
      'https://images.pexels.com/photos/1543444/pexels-photo-1543444.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=800',
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=60',
      'https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=800&q=60',
    ],
    desc: 'Cape Town combines dramatic scenery and vibrant city life — perfect for coastal and mountain lovers.'
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    type: 'City',
    short: 'Neon lights, food and culture.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=70',
    best: 'March - May, September - November',
    highlights: 'Food, Tech, Culture',
    gallery: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=60',
      'https://images.unsplash.com/photo-1505678261036-a3fcc5e884ee?auto=format&fit=crop&w=800&q=60',
      'https://images.pexels.com/photos/2599247/pexels-photo-2599247.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=800',
    ],
    desc: 'Tokyo is a mega-city mixing tradition and cutting-edge modern life with amazing food and neighborhoods to explore.'
  },
  {
    id: 'dubai',
    name: 'Dubai',
    type: 'City',
    short: 'Luxury, skyscrapers and desert adventures.',
    image: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1200&q=70',
    best: 'November - March',
    highlights: 'Shopping, Desert safaris, Modern architecture',
    gallery: [
      'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=800&q=60',
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=60',
      'https://images.pexels.com/photos/2115367/pexels-photo-2115367.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=800',
    ],
    desc: 'Dubai is modern and flashy — great for luxury stays, unique architecture and desert excursions.'
  }
];

// DOM refs
const destGrid = document.getElementById('destGrid');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const typeSelect = document.getElementById('typeSelect');
const noResults = document.getElementById('noResults');
const clearBtn = document.getElementById('clearBtn');

const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalType = document.getElementById('modalType');
const modalBest = document.getElementById('modalBest');
const modalHighlights = document.getElementById('modalHighlights');
const modalGallery = document.getElementById('modalGallery');

const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');
const yearSpan = document.getElementById('year');

// initial render
function renderCards(list) {
  destGrid.innerHTML = '';
  if (!list.length) {
    noResults.hidden = false;
    return;
  }
  noResults.hidden = true;
  list.forEach(item => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img loading="lazy" src="${item.image}" alt="${item.name}" />
      <div class="card-body">
        <h3 class="card-title">${item.name}</h3>
        <p class="card-text">${item.short}</p>
        <div class="card-actions">
          <small style="color:var(--muted)">${item.type}</small>
          <div>
            <button class="btn-ghost" onclick="shareDest('${item.id}')">Share</button>
            <button class="btn-view" data-id="${item.id}">View</button>
          </div>
        </div>
      </div>
    `;
    destGrid.appendChild(card);
  });

  // attach view handlers
  document.querySelectorAll('.btn-view').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.id));
  });
}

function shareDest(id){
  const d = destinations.find(x => x.id === id);
  const text = `${d.name} — ${d.short}`;
  if (navigator.share) {
    navigator.share({title: d.name, text, url: location.href}).catch(()=>{});
  } else {
    // fallback: copy to clipboard
    navigator.clipboard?.writeText(`${d.name} - ${text}`).then(()=>alert('Copied to clipboard'));
  }
}

function openModal(id){
  const d = destinations.find(x => x.id === id);
  if(!d) return;
  modalImage.src = d.image;
  modalImage.alt = d.name;
  modalTitle.textContent = d.name;
  modalDesc.textContent = d.desc;
  modalType.textContent = d.type;
  modalBest.textContent = d.best;
  modalHighlights.textContent = d.highlights;
  modalGallery.innerHTML = d.gallery.map(src => `<img src="${src}" alt="${d.name} photo" loading="lazy">`).join('');
  modal.setAttribute('aria-hidden','false');
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

// close modal
function closeModal(){
  modal.setAttribute('aria-hidden','true');
  modal.style.display = 'none';
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if(e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') closeModal();
});

// search & filter
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = searchInput.value.trim().toLowerCase();
  const type = typeSelect.value;
  const results = destinations.filter(d => {
    const matchQ = q ? (d.name.toLowerCase().includes(q) || d.short.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q)) : true;
    const matchType = type ? d.type === type : true;
    return matchQ && matchType;
  });
  renderCards(results);
});

clearBtn?.addEventListener('click', ()=>{
  searchInput.value = '';
  typeSelect.value = '';
  renderCards(destinations);
});

// contact form (demo action)
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  // simple validation
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if(!name || !email || !message){
    alert('Please fill all fields.');
    return;
  }
  // demo: show success and reset
  contactSuccess.hidden = false;
  contactForm.reset();
  setTimeout(()=> contactSuccess.hidden = true, 3000);
});

// utility: set year
yearSpan.textContent = new Date().getFullYear();

// initial page load
renderCards(destinations);
