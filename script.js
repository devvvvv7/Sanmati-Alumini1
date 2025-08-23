/* ============================
   Merged script: directory + demo data + animations
   ============================ */

/* ---------- Demo data (15 entries) ---------- */
const demoAlumni = [
  { name: "Rajesh Kumar", batch: "2015-2019", profession: "Engineer", company: "Tech Solutions Ltd.", location: "Mumbai, India", email: "rajesh.k@example.com", linkedin: "https://linkedin.com/in/rajeshk" , bio: "Founder of Tech Solutions — builds cloud platforms for SMEs." },
  { name: "Priya Sharma", batch: "2010-2014", profession: "Doctor", company: "Apollo Hospitals", location: "Delhi, India", email: "priya.s@example.com", linkedin: "", bio: "Cardiac surgeon focused on community health outreach." },
  { name: "Amit Patel", batch: "2020-2024", profession: "Software Developer", company: "Google India", location: "Bangalore, India", email: "amit.p@example.com", linkedin: "https://linkedin.com/in/amitpatel", bio: "Full-stack engineer working on scalable web services." },
  { name: "Neha Singh", batch: "2005-2009", profession: "Teacher", company: "International School", location: "Pune, India", email: "neha.s@example.com", linkedin: "", bio: "High school mathematics teacher and mentor for exam prep." },
  { name: "Vikas Agarwal", batch: "2012-2016", profession: "Entrepreneur", company: "Startup Ventures", location: "Dubai, UAE", email: "vikas.a@example.com", linkedin: "https://linkedin.com/in/vikasagarwal", bio: "Investor & founder working on sustainable consumer products." },
  { name: "Simran Kaur", batch: "2018-2022", profession: "Designer", company: "Creative Minds Studio", location: "Chandigarh, India", email: "simran.k@example.com", linkedin: "", bio: "Product & UX designer with a passion for education apps." },
  { name: "Rohan Mehta", batch: "2000-2004", profession: "Lawyer", company: "Mehta & Associates", location: "Kolkata, India", email: "rohan.m@example.com", linkedin: "", bio: "Corporate lawyer specializing in IP and technology contracts." },
  { name: "Ananya Verma", batch: "2016-2020", profession: "Scientist", company: "ISRO", location: "Hyderabad, India", email: "ananya.v@example.com", linkedin: "", bio: "Research scientist working in satellite data analysis." },
  { name: "Suresh Iyer", batch: "1995-1999", profession: "Professor", company: "IIT Madras", location: "Chennai, India", email: "suresh.i@example.com", linkedin: "", bio: "Professor of Mechanical Engineering and advisor to student projects." },
  { name: "Fatima Khan", batch: "2011-2015", profession: "Journalist", company: "Times of India", location: "Lucknow, India", email: "fatima.k@example.com", linkedin: "", bio: "Investigative journalist covering education and policy." },
  { name: "Arjun Reddy", batch: "2017-2021", profession: "Civil Engineer", company: "L&T Constructions", location: "Hyderabad, India", email: "arjun.r@example.com", linkedin: "", bio: "Site lead for large-scale urban infrastructure projects." },
  { name: "Meera Joshi", batch: "2008-2012", profession: "Chartered Accountant", company: "PwC", location: "Ahmedabad, India", email: "meera.j@example.com", linkedin: "", bio: "Finance leader specializing in audit and compliance." },
  { name: "Kunal Kapoor", batch: "2003-2007", profession: "Banker", company: "HSBC", location: "London, UK", email: "kunal.k@example.com", linkedin: "", bio: "Relationship manager in global commercial banking." },
  { name: "Divya Nair", batch: "2019-2023", profession: "Data Scientist", company: "Infosys", location: "Kochi, India", email: "divya.n@example.com", linkedin: "", bio: "Works on ML models for retail analytics." },
  { name: "Aditya Sharma", batch: "2014-2018", profession: "Marketing Manager", company: "PepsiCo", location: "New York, USA", email: "aditya.s@example.com", linkedin: "", bio: "Brand & growth marketer with global campaign experience." }
];

/* ---------- Global state ---------- */
let SHEET_ALUMNI = []; // replaced when sheet loads
const alumniGrid = () => document.getElementById("alumniGrid");

/* ---------- Utility helpers ---------- */
function initials(name) {
  if (!name) return "SA";
  const parts = name.split(' ').filter(Boolean).slice(0,2);
  return parts.map(p => p[0].toUpperCase()).join('');
}

/* ---------- Render alumni cards ---------- */
function createAlumniCard(a) {
  const card = document.createElement('div');
  card.className = 'alumni-card fade-in';

  const linkedInHtml = a.linkedin ? `<a class="icon-link" href="${a.linkedin}" target="_blank" rel="noopener">LinkedIn</a>` : '';
  const emailHtml = a.email ? `<a class="icon-link" href="mailto:${a.email}">Email</a>` : '';

  card.innerHTML = `
    <div class="alumni-top">
      <div class="alumni-photo">${initials(a.name)}</div>
      <div class="alumni-body">
        <div class="alumni-name">${a.name || '—'}</div>
        <div class="alumni-meta">${a.batch || 'Batch —'} • ${a.profession || '—'}</div>
      </div>
    </div>
    <div class="alumni-bio">${a.bio || ''}</div>
    <div class="alumni-meta"><strong>${a.company || '-'}</strong> • ${a.location || '-'}</div>
    <div class="alumni-actions" style="margin-top:10px;">
      <span class="badge">${a.profession || 'Alumnus'}</span>
      ${linkedInHtml} ${emailHtml}
      <button class="btn btn-primary" style="margin-left:auto;" onclick="requestAccess('${(a.name||'').replace(/'/g, "\\'")}')">Request Connect</button>
    </div>
  `;
  return card;
}

function displayAlumni(list) {
  const grid = alumniGrid();
  if (!grid) return;
  grid.innerHTML = '';
  if (!list || list.length === 0) {
    grid.innerHTML = `<div class="alumni-card"><div class="alumni-body"><div class="alumni-name">No results found</div></div></div>`;
    return;
  }
  list.forEach(a => grid.appendChild(createAlumniCard(a)));
}

/* ---------- Load from Google Sheet (gviz JSON) ---------- */
async function loadAlumniFromSheet() {
  // Replace with your sheet gviz url; current example kept as provided earlier.
  const sheetURL = "https://docs.google.com/spreadsheets/d/2PACX-1vSdxQrD2F3uU3lyf0vqZj_r3WNjcHnbWCgc3vkGc-o2mSKcJtsBCJwa5hLEHyihFlMaXnsDhfkU5Jtx/gviz/tq?tqx=out:json";
  try {
    const res = await fetch(sheetURL, { cache: "no-store" });
    const text = await res.text();
    // gviz returns: /**/google.visualization.Query.setResponse(...);
    const json = JSON.parse(text.substr(47).slice(0, -2));
    const rows = json.table.rows || [];
    SHEET_ALUMNI = rows.map(r => ({
      name: r.c[0]?.v || "",
      email: r.c[1]?.v || "",
      batch: r.c[2]?.v || "",
      profession: r.c[3]?.v || "",
      company: r.c[4]?.v || "",
      location: r.c[5]?.v || "",
      linkedin: r.c[6]?.v || "",
      bio: r.c[7]?.v || ""
    }));
  } catch (err) {
    console.warn("Could not load Google Sheet — using demo data. Error:", err);
    SHEET_ALUMNI = [];
  } finally {
    // If sheet yields no rows, use demo as fallback
    const source = (SHEET_ALUMNI && SHEET_ALUMNI.length) ? SHEET_ALUMNI : demoAlumni;
    displayAlumni(source);
    // update alumni counter base (show at least 100k as requested)
    const countEl = document.getElementById('alumniCount');
    if (countEl) {
      const sheetCount = SHEET_ALUMNI.length || demoAlumni.length;
      // show at minimum 100000 as user requested; if sheet bigger, show sheet count
      const displayCount = Math.max(100000, sheetCount);
      countEl.setAttribute('data-count', displayCount);
    }
  }
}

/* ---------- Filters & search ---------- */
function setupFilters() {
  const searchInput = document.getElementById('searchInput');
  const batchFilter = document.getElementById('batchFilter');
  const professionFilter = document.getElementById('professionFilter');

  function getSource() {
    return (SHEET_ALUMNI && SHEET_ALUMNI.length) ? SHEET_ALUMNI : demoAlumni;
  }

  function filterFn() {
    const q = (searchInput.value || '').toLowerCase().trim();
    const b = batchFilter.value || '';
    const p = professionFilter.value || '';

    const source = getSource();
    const results = source.filter(a => {
      const matchesSearch = !q || (
        (a.name || '').toLowerCase().includes(q) ||
        (a.profession || '').toLowerCase().includes(q) ||
        (a.company || '').toLowerCase().includes(q) ||
        (a.location || '').toLowerCase().includes(q) ||
        (a.bio || '').toLowerCase().includes(q)
      );
      const matchesBatch = !b || (a.batch || '') === b;
      const matchesProfession = !p || (a.profession || '') === p;
      return matchesSearch && matchesBatch && matchesProfession;
    });

    displayAlumni(results);
  }

  searchInput.addEventListener('input', filterFn);
  batchFilter.addEventListener('change', filterFn);
  professionFilter.addEventListener('change', filterFn);
}

/* ---------- Counters animation ---------- */
function animateCounters() {
  const counters = document.querySelectorAll('.hero-stat-number');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'), 10) || 0;
    let current = 0;
    const duration = 1400;
    const stepTime = 20;
    const steps = Math.ceil(duration/stepTime);
    const increment = target / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      // format with K+ for alumni if large
      if (target >= 1000) {
        if (target >= 1000000) {
          counter.textContent = Math.round(current).toLocaleString();
        } else if (target >= 1000 && counter.id === 'alumniCount') {
          // show as 100K+ style if user requested display
          const rounded = Math.floor(current / 1000);
          counter.textContent = `${rounded.toLocaleString()}K+`;
        } else {
          counter.textContent = Math.floor(current).toLocaleString();
        }
      } else {
        counter.textContent = Math.floor(current);
      }
    }, stepTime);
  });
}

/* ---------- Spotlight carousel ---------- */
let currentSpotlight = 0;
function initializeSpotlightCarousel() {
  setInterval(nextSpotlight, 5000);
}
function nextSpotlight() {
  const track = document.getElementById('spotlightTrack'); if (!track) return;
  const cards = track.children; if (!cards.length) return;
  currentSpotlight = (currentSpotlight + 1) % cards.length;
  track.style.transform = `translateX(-${currentSpotlight * 100}%)`;
}
function previousSpotlight() {
  const track = document.getElementById('spotlightTrack'); if (!track) return;
  const cards = track.children; if (!cards.length) return;
  currentSpotlight = (currentSpotlight === 0) ? cards.length - 1 : currentSpotlight - 1;
  track.style.transform = `translateX(-${currentSpotlight * 100}%)`;
}

/* ---------- Timeline interaction ---------- */
function initializeTimeline() {
  const items = document.querySelectorAll('.timeline-item');
  items.forEach(item => item.addEventListener('click', () => {
    items.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  }));
}

/* ---------- Scroll fade-in ---------- */
function initializeScrollEffects() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('fade-in');
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('section, .alumni-card, .impact-card, .spotlight-card').forEach(el => observer.observe(el));
}

/* ---------- Navbar effect ---------- */
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  if (window.scrollY > 80) {
    nav.style.boxShadow = '0 6px 28px rgba(2,6,23,0.08)';
  } else {
    nav.style.boxShadow = '0 2px 12px rgba(2,6,23,0.02)';
  }
});

/* ---------- Registration handlers ---------- */
function afterRegister() {
  alert("✅ Thank you for registering! Your profile will be added to the directory shortly.");
  // reload directory to pick up new entries if available
  loadAlumniFromSheet();
}
function requestAccess(name) {
  alert(`Connection request sent to ${name}. They will be notified if they have a profile on file.`);
}

/* ---------- Initialize everything ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Load sheet; if fails, demo will be used inside loader
  loadAlumniFromSheet().then(() => {
    setupFilters();
    initializeTimeline();
    initializeScrollEffects();
    initializeSpotlightCarousel();
    // animate counters after small delay so DOM sets data-count
    setTimeout(animateCounters, 450);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
});

