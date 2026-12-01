/* ---------- Data ---------- */
const CATS = {
  "1st Secondary": "fa-seedling", "2nd Secondary": "fa-layer-group", "Web Development": "fa-globe",
  "Frontend": "fa-palette", "Backend": "fa-server", "Mobile": "fa-mobile-screen",
  "Data & AI": "fa-brain", "Design": "fa-pen-ruler", "Cybersecurity": "fa-shield-halved",
  "Languages": "fa-terminal", "DevOps & Cloud": "fa-cloud"
};
const HUE = { "1st Secondary": 150, "2nd Secondary": 190, "Web Development": 220, "Frontend": 265, "Backend": 20, "Mobile": 330, "Data & AI": 280, "Design": 340, "Cybersecurity": 0, "Languages": 40, "DevOps & Cloud": 200 };
// [title, category, instructor, price, rating, students, level, icon, description]
const RAW = [
  ["HTML5 Foundations & Tags","1st Secondary","Eng. Ahmed",19.99,4.8,12400,"Beginner","fa-html5","Page structure, semantic tags, tables and forms, built for first-year secondary students."],
  ["CSS3 Styling & Colors","1st Secondary","Eng. Sara",19.99,4.9,11800,"Beginner","fa-css3-alt","Selectors, the box model, typography and backgrounds to make clean web pages."],
  ["Introduction to JavaScript Logic","1st Secondary","Dr. Mohamed",24.99,4.7,10200,"Beginner","fa-js","Variables, functions, conditions and your first simple scripts."],
  ["Computer Science Basics","1st Secondary","Eng. Laila",14.99,4.6,7600,"Beginner","fa-microchip","How computers, algorithms and the internet work, explained without jargon."],
  ["Advanced CSS Flexbox & Grid","2nd Secondary","Eng. Mahmoud",29.99,5.0,9400,"Intermediate","fa-table-columns","Responsive layouts, multi-column designs and professional navigation bars."],
  ["JavaScript DOM Manipulation","2nd Secondary","Eng. Khaled",34.99,4.9,9100,"Intermediate","fa-js","Handle events and build interactive calculators and to-do lists."],
  ["Responsive Web Design Project","2nd Secondary","Eng. Nour",39.99,4.8,8200,"Intermediate","fa-mobile-screen-button","Combine HTML, CSS and JS to build a complete portfolio website."],
  ["Python for Beginners","2nd Secondary","Eng. Omar",29.99,4.8,8700,"Beginner","fa-python","Write real programs with Python: loops, lists, functions and small games."],
  ["Full-Stack Web Development Bootcamp","Web Development","Dr. Angela Yu",59.99,4.9,48200,"Intermediate","fa-layer-group","HTML, CSS, JavaScript, Node.js, React and MongoDB from scratch."],
  ["Modern JavaScript: ES6 and Beyond","Web Development","Jonas Schmedtmann",44.99,4.8,31500,"Intermediate","fa-js","Async code, modules, closures and the patterns used in real projects."],
  ["TypeScript for Professionals","Web Development","Stephen Grider",42.99,4.7,18900,"Intermediate","fa-code","Add static types to JavaScript and catch bugs before they ship."],
  ["Advanced React.js & Redux Ecosystem","Frontend","Maximilian Schwarzmüller",49.99,4.9,36400,"Advanced","fa-react","High-performance single-page apps with modern hooks and state management."],
  ["Vue 3 & Pinia Complete Guide","Frontend","Anna Kowalski",39.99,4.7,14200,"Intermediate","fa-vuejs","Composition API, routing and state management for Vue 3 apps."],
  ["Next.js 15: Full-Stack React","Frontend","Lee Robinson",54.99,4.8,21300,"Advanced","fa-bolt","Server components, routing, data fetching and deployment."],
  ["Tailwind CSS from Zero to Pro","Frontend","Adam Wathan",24.99,4.8,17600,"Beginner","fa-wind","Design fast with utility classes and build your own component library."],
  ["Node.js & Express API Masterclass","Backend","Jose Portilla",49.99,4.7,26800,"Intermediate","fa-node-js","REST APIs, authentication, validation and database integration."],
  ["SQL & PostgreSQL Bootcamp","Backend","Colt Steele",34.99,4.8,22100,"Beginner","fa-database","Query, design and optimize relational databases with real datasets."],
  ["Django & Python Web Apps","Backend","Mosh Hamedani",44.99,4.7,15900,"Intermediate","fa-python","Build secure, scalable web applications with Django."],
  ["Flutter & Dart: Build iOS and Android Apps","Mobile","Angela Müller",54.99,4.8,28700,"Intermediate","fa-mobile-screen","One codebase, two platforms: build and publish beautiful mobile apps."],
  ["React Native in Practice","Mobile","Kevin Chen",49.99,4.6,13400,"Intermediate","fa-react","Ship cross-platform apps with native performance and smooth navigation."],
  ["Machine Learning A–Z","Data & AI","Kirill Eremenko",64.99,4.7,52300,"Intermediate","fa-brain","Regression, classification and clustering with Python and scikit-learn."],
  ["Data Analysis with Python & Pandas","Data & AI","Wes Taylor",39.99,4.8,24600,"Beginner","fa-chart-line","Clean, explore and visualize data like a working analyst."],
  ["Generative AI & Prompt Engineering","Data & AI","Priya Nair",44.99,4.9,19800,"Beginner","fa-wand-magic-sparkles","Build apps with large language models and write prompts that work."],
  ["UI/UX Design Masterclass with Figma","Design","Sarah Doody",39.99,4.7,20400,"Beginner","fa-pen-ruler","Wireframing, user research, design systems and interactive prototypes."],
  ["Design Systems & Accessibility","Design","Marco Rossi",34.99,4.8,9300,"Intermediate","fa-universal-access","Create consistent, inclusive interfaces that work for everyone."],
  ["Ethical Hacking Fundamentals","Cybersecurity","Zaid Sabih",49.99,4.7,27500,"Intermediate","fa-user-secret","Penetration testing basics, network security and web vulnerabilities."],
  ["Web Security: OWASP Top 10","Cybersecurity","Elena Petrova",37.99,4.8,11200,"Advanced","fa-lock","Find and fix the most common vulnerabilities in real applications."],
  ["Java Programming Masterclass","Languages","Tim Buchalka",49.99,4.6,33700,"Beginner","fa-java","Object-oriented programming from variables to full applications."],
  ["C++ for Engineers","Languages","Frank Mitropoulos",44.99,4.6,12100,"Intermediate","fa-gear","Memory, pointers and the STL for performance-critical code."],
  ["Rust: Fast and Safe Systems","Languages","Nina Larsen",47.99,4.8,8800,"Advanced","fa-cube","Ownership, lifetimes and concurrency without fear."],
  ["Git & GitHub Essentials","DevOps & Cloud","Kevin Stratvert",14.99,4.8,29400,"Beginner","fa-code-branch","Version control, branching and pull requests for solo and team work."],
  ["Docker & Kubernetes: The Practical Guide","DevOps & Cloud","Bret Fisher",54.99,4.8,23800,"Advanced","fa-docker","Containerize apps and run them reliably at scale."],
  ["AWS Cloud Practitioner Prep","DevOps & Cloud","Neal Davis",29.99,4.7,31000,"Beginner","fa-cloud","Core AWS services, pricing and security, ready for the certification exam."]
];
const courses = RAW.map((r, i) => ({ id: i + 1, title: r[0], category: r[1], instructor: r[2], price: r[3], rating: r[4], students: r[5], level: r[6], icon: r[7], desc: r[8], hue: HUE[r[1]] }));

/* ---------- State ---------- */
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
let cart = load('edu_cart', []), enrolled = load('edu_enrolled', []);
let discussions = load('edu_discussions', [
  { user: "Student_Amr", text: "How do I center a div using CSS Flexbox in the 2nd Secondary course?" },
  { user: "Teacher_Ahmed", text: "Use display: flex; justify-content: center; align-items: center;" }]);
let currentUser = localStorage.getItem('edu_user'), isSignUpMode = false;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'k' : n;
const iconClass = i => (['fa-html5','fa-css3-alt','fa-js','fa-python','fa-react','fa-vuejs','fa-node-js','fa-java','fa-docker'].includes(i) ? 'fa-brands ' : 'fa-solid ') + i;
const cover = c => `background:linear-gradient(135deg,hsl(${c.hue} 70% 42%),hsl(${(c.hue + 40) % 360} 75% 30%))`;


/* ---------- Real photos (Unsplash) ---------- */
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=75`;
const POOLS = {
  school: ["1503676260728-1c00da094a0b","1522202176988-66273c2fd55f","1427504494785-3a9ca7044f45","1509062522246-3755977927d7"],
  code: ["1461749280684-dccba630e2f6","1498050108023-c5249f4df085","1555066931-4365d14bab8c","1542831371-29b0f74f9713","1587620962725-abab7fe55159","1517694712202-14dd9538aa97","1505238680356-667803448bb6"],
  design: ["1561070791-2526d30994b8","1581291518633-83b4ebd1d83e","1558655146-9f40138edfeb"],
  data: ["1677442136019-21780ecad995","1551288049-bebda4e38f71","1555949963-ff9fe0c870eb","1518770660439-4636190af475"],
  security: ["1550751827-4bd374c3f58b","1563986768609-322da13575f3","1510511459019-5dda7724fd87"],
  mobile: ["1512941937669-90a1b58e7e9c","1551650975-87deedd944c3"],
  cloud: ["1558494949-ef010cbdcc31","1451187580459-43490279c0fa","1667372393119-3d4c48d07fb9"]
};
const POOL_OF = { "1st Secondary": "school", "2nd Secondary": "school", "Web Development": "code", "Frontend": "code", "Backend": "code", "Languages": "code", "Mobile": "mobile", "Data & AI": "data", "Design": "design", "Cybersecurity": "security", "DevOps & Cloud": "cloud" };
const photo = c => { const p = POOLS[POOL_OF[c.category]]; return U(p[c.id % p.length]); };
const img = (c, cls = '') => `<img class="${cls}" src="${photo(c)}" alt="${esc(c.title)}" loading="lazy" onerror="this.remove()">`;

/* ---------- Init ---------- */
window.addEventListener('DOMContentLoaded', () => {
  const theme = localStorage.getItem('edu_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', theme); updateThemeIcon(theme);
  $('categoryFilter').innerHTML = '<option value="all">All categories</option>' + Object.keys(CATS).map(c => `<option>${c}</option>`).join('');
  $('homeChips').innerHTML = Object.entries(CATS).map(([c, i]) => `<button class="chip" onclick="openCategory('${c}')"><i class="fa-solid ${i}"></i>${c}</button>`).join('');
  $('statCourses').textContent = courses.length + '+';
  $('statStudents').textContent = fmt(courses.reduce((s, c) => s + c.students, 0)) + '+';
  $('statCats').textContent = Object.keys(CATS).length;
  document.querySelectorAll('.nav-link').forEach(l => l.onclick = () => switchPage(l.dataset.page));
  toggleAuthMode('signin');
  renderAll(); updateCartBadge(); checkAuthUI();
});
function renderAll() {
  $('homeGrid').innerHTML = [...courses].sort((a, b) => b.rating - a.rating || b.students - a.students).slice(0, 8).map(card).join('');
  renderCatalog();
  $('firstSecondaryGrid').innerHTML = courses.filter(c => c.category === '1st Secondary').map(card).join('');
  $('secondSecondaryGrid').innerHTML = courses.filter(c => c.category === '2nd Secondary').map(card).join('');
  renderDashboard(); renderDiscussions();
}

/* ---------- Theme & navigation ---------- */
function toggleTheme() {
  const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t); localStorage.setItem('edu_theme', t);
  updateThemeIcon(t); showToast(`Switched to ${t} mode`);
}
function updateThemeIcon(t) { $('themeIcon').className = t === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'; }
function switchPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.page === id));
  $(`${id}-page`)?.classList.add('active');
  document.body.classList.remove('nav-open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id === 'cart') renderCart();
  if (id === 'dashboard') renderDashboard();
}
function openCategory(c) { $('categoryFilter').value = c; switchPage('catalog'); renderCatalog(); }

/* ---------- Courses ---------- */
function card(c) {
  const done = enrolled.includes(c.id);
  return `<article class="course-card">
    <div class="course-cover" style="${cover(c)}" onclick="openCourseDetails(${c.id})"><i class="${iconClass(c.icon)}"></i>${img(c)}<span class="course-tag">${c.category}</span></div>
    <div class="course-content">
      <h3 class="course-title" onclick="openCourseDetails(${c.id})">${esc(c.title)}</h3>
      <div class="course-meta"><span>${esc(c.instructor)}</span><span class="star"><i class="fa-solid fa-star"></i> ${c.rating}</span><span>${fmt(c.students)} learners</span></div>
      <div class="course-meta"><span>${c.level}</span></div>
      <div class="course-footer"><span class="course-price">$${c.price}</span>
      ${done ? '<span class="enrolled"><i class="fa-solid fa-circle-check"></i> Enrolled</span>' : `<button class="btn-primary sm" onclick="addToCart(${c.id})">Enroll</button>`}</div>
    </div></article>`;
}
function renderCatalog() {
  const q = $('searchInput').value.toLowerCase(), cat = $('categoryFilter').value, lvl = $('levelFilter').value, sort = $('sortFilter').value;
  const list = courses.filter(c => (c.title + c.instructor).toLowerCase().includes(q) && (cat === 'all' || c.category === cat) && (lvl === 'all' || c.level === lvl));
  const by = { popular: (a, b) => b.students - a.students, rating: (a, b) => b.rating - a.rating, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price };
  list.sort(by[sort]);
  $('resultCount').textContent = `${list.length} course${list.length === 1 ? '' : 's'} found`;
  $('catalogGrid').innerHTML = list.length ? list.map(card).join('') : '<div class="empty-state">No courses match your filters. Try a different search or clear a filter.</div>';
}
function openCourseDetails(id) {
  const c = courses.find(x => x.id === id); if (!c) return;
  const done = enrolled.includes(id);
  $('courseDetailsContent').innerHTML = `<div class="details-container">
    <div class="details-cover" style="${cover(c)}"><i class="${iconClass(c.icon)}"></i>${img(c)}</div>
    <div class="details-body">
      <span class="pill">${c.category}</span><span class="pill">${c.level}</span>
      <h2>${esc(c.title)}</h2>
      <div class="course-meta"><span>By <b>${esc(c.instructor)}</b></span><span class="star"><i class="fa-solid fa-star"></i> ${c.rating}</span><span>${c.students.toLocaleString()} learners</span></div>
      <p>${esc(c.desc)}</p>
      <div class="details-price">$${c.price}</div>
      ${done ? '<button class="btn-primary" disabled>Already enrolled</button>' : `<button class="btn-primary" onclick="addToCart(${id})"><i class="fa-solid fa-cart-shopping"></i> Add to cart</button>`}
    </div></div>`;
  switchPage('details');
}

/* ---------- Cart ---------- */
function addToCart(id) {
  if (enrolled.includes(id)) return showToast("You are already enrolled in this course");
  if (cart.includes(id)) return showToast("Course is already in your cart");
  cart.push(id); saveCart(); showToast("Added to cart");
}
function renderCart() {
  const list = $('cartItemsList'); let sub = 0;
  if (!cart.length) list.innerHTML = '<div class="empty-state">Your cart is empty. Browse the catalog to find your next course.</div>';
  else list.innerHTML = cart.map(id => {
    const c = courses.find(x => x.id === id); sub += c.price;
    return `<div class="cart-item"><div class="cart-thumb" style="${cover(c)}"><i class="${iconClass(c.icon)}"></i>${img(c)}</div>
      <div style="flex:1"><b>${esc(c.title)}</b><div class="course-meta">${esc(c.instructor)}</div><div class="course-price">$${c.price}</div></div>
      <button class="rm" onclick="removeFromCart(${id})" aria-label="Remove"><i class="fa-solid fa-trash"></i></button></div>`;
  }).join('');
  $('cartSubtotal').textContent = $('cartTotal').textContent = `$${sub.toFixed(2)}`;
}
function removeFromCart(id) { cart = cart.filter(i => i !== id); saveCart(); renderCart(); showToast("Removed from cart"); }
function saveCart() { localStorage.setItem('edu_cart', JSON.stringify(cart)); updateCartBadge(); renderAll(); }
function updateCartBadge() { $('cartCount').textContent = cart.length; }
function checkout() {
  if (!cart.length) return showToast("Your cart is empty");
  enrolled.push(...cart); cart = [];
  localStorage.setItem('edu_enrolled', JSON.stringify(enrolled));
  saveCart(); switchPage('dashboard'); showToast("Enrollment successful. Happy learning!");
}
function renderDashboard() {
  $('enrolledCount').textContent = enrolled.length;
  const mine = courses.filter(c => enrolled.includes(c.id));
  $('myCoursesGrid').innerHTML = mine.length ? mine.map(card).join('') : '<div class="empty-state">You haven\'t enrolled in any courses yet. Pick one from the catalog.</div>';
}

/* ---------- Community ---------- */
function postDiscussion() {
  const t = $('communityInput').value.trim(); if (!t) return;
  discussions.unshift({ user: currentUser || "Student_Guest", text: t });
  localStorage.setItem('edu_discussions', JSON.stringify(discussions));
  $('communityInput').value = ''; renderDiscussions(); showToast("Discussion posted");
}
function renderDiscussions() {
  $('discussionFeed').innerHTML = discussions.map(d => `<div class="post"><b><i class="fa-solid fa-circle-user"></i> ${esc(d.user)}</b><span>${esc(d.text)}</span></div>`).join('');
}

/* ---------- Auth ---------- */
function openAuthModal() { $('authModal').classList.add('open'); }
function closeAuthModal() { $('authModal').classList.remove('open'); }
function toggleAuthMode(mode) {
  isSignUpMode = mode === 'signup';
  $('modalTitle').textContent = isSignUpMode ? "Create account" : "Welcome back";
  $('modalSubtitle').textContent = isSignUpMode ? "Join EduForge Pro and start learning" : "Sign in to your EduForge Pro account";
  $('nameGroup').hidden = !isSignUpMode;
  $('authSubmitBtn').textContent = isSignUpMode ? "Sign up" : "Sign in";
  $('authSwitchText').innerHTML = isSignUpMode ? `Already have an account? <span onclick="toggleAuthMode('signin')">Sign in</span>` : `Don't have an account? <span onclick="toggleAuthMode('signup')">Sign up</span>`;
}
function handleAuthSubmit() {
  const email = $('authEmailInput').value.trim(), pass = $('authPasswordInput').value.trim(), name = $('regNameInput').value.trim();
  if (!email || !pass) return showToast("Enter your email and password");
  if (isSignUpMode && !name) return showToast("Enter your full name");
  currentUser = isSignUpMode ? name : email;
  localStorage.setItem('edu_user', currentUser);
  checkAuthUI(); closeAuthModal(); showToast(`Welcome, ${currentUser}`);
}
function checkAuthUI() {
  $('authHeaderContainer').innerHTML = currentUser
    ? `<div class="user-pill"><i class="fa-solid fa-user"></i><span>${esc(currentUser)}</span><button onclick="signOut()" title="Sign out"><i class="fa-solid fa-right-from-bracket"></i></button></div>`
    : `<button class="auth-btn" onclick="openAuthModal()">Sign in</button>`;
}
function signOut() { localStorage.removeItem('edu_user'); currentUser = null; checkAuthUI(); showToast("Signed out"); }

/* ---------- Toast ---------- */
let toastTimer;
function showToast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}
