/**
 * ==============================================================================
 * KSHAMTALAYA — Learning Ecosystem Programs Showcase
 * Child-at-Center Interactive Ecosystem + Bento Grid + Gallery Modal
 * ==============================================================================
 *
 * 📝 CONTENT CONFIGURATION:
 * Update programme text, stats, and photos in KSHAMTALAYA_PROGRAMS below.
 */

export const KSHAMTALAYA_PROGRAMS = [
  {
    id: 'school-excellence',
    title: 'School Excellence Program',
    tagline: 'Transforming public schools from within into self-sustaining hubs of holistic learning.',
    approach: 'Demonstration',
    approachCategory: 'demonstration',
    color: '#F5913E',
    badgeClass: 'eco-card__cat--demo',
    location: 'Bihar, Delhi & Rajasthan',
    cover: '/assets/programs/joyful-learning.jpg',
    shortDesc: 'We embed dedicated facilitators directly inside government schools to systematically transition them into self-sustaining hubs of quality learning and student well-being.',
    stats: [
      { value: '17,000+', label: 'Children Reached' },
      { value: '100', label: 'Govt Schools' },
      { value: '3', label: 'States' }
    ],
    challenge: 'Government schools in underserved rural and tribal regions struggle with rote-learning, student anxiety, absenteeism, and an absence of child-centric pedagogical resources.',
    response: 'We embed dedicated facilitators directly inside government schools to systematically transition them into self-sustaining hubs of quality learning, student well-being, and structured institutional governance.',
    pillars: [
      { title: 'Cluster Excellence Learning Labs (C.E.L.L.)', desc: 'Tactile learning kits, library corners, and math labs.' },
      { title: 'Foundational Literacy & Numeracy', desc: 'Activity-based accelerated learning tracks.' },
      { title: 'Student Well-being & Mindfulness', desc: 'Daily emotional check-ins and safe circles.' },
      { title: 'Institutional Governance & SMCs', desc: 'Equipping School Management Committees for sustained ownership.' }
    ],
    tags: ['C.E.L.L. Labs', 'FLN Learning', 'Well-being'],
    photos: [
      { src: '/assets/programs/joyful-learning.jpg', title: 'Joyful Learning Sessions', caption: 'Interactive, child-centered foundational learning inside a government school classroom.' },
      { src: '/assets/programs/classroom-facilitation.jpg', title: 'Classroom Facilitation', caption: 'Facilitator working alongside children with customized learning toolkits.' },
      { src: '/assets/programs/computer-classes.jpg', title: 'Digital Literacy Classes', caption: 'First-time digital exposure and coding games for tribal children.' },
      { src: '/assets/programs/mathematics.jpg', title: 'Activity-Based Mathematics', caption: 'Peer-led numeracy learning using counting sticks and logic puzzles.' },
      { src: '/assets/programs/library-session.jpg', title: 'Library & Reading Circles', caption: 'Children exploring picture books and cultivating a love for reading.' },
      { src: '/assets/programs/presentation-of-work.jpg', title: 'Student Presentations', caption: 'Children sharing projects with classmates, building confidence.' }
    ]
  },
  {
    id: 'teacher-support',
    title: 'Teacher Support Program',
    tagline: 'Empowering public school educators with compassionate pedagogical toolkits.',
    approach: 'Demonstration',
    approachCategory: 'demonstration',
    color: '#F5913E',
    badgeClass: 'eco-card__cat--demo',
    location: 'Rajasthan, Bihar & Delhi (All Regions)',
    cover: '/assets/programs/teachers-workshop.jpg',
    shortDesc: 'A targeted, peer-led professional development model that equips public school educators with instructional toolkits and mental health frameworks to manage complex classrooms.',
    stats: [
      { value: '1,200+', label: 'Teachers Mentored' },
      { value: '100', label: 'Mentor Teachers' },
      { value: 'SEE', label: 'Learning Framework' }
    ],
    challenge: 'Educators face chronic burnout, large multi-grade classrooms, and lack supportive spaces for reflection on mental health and pedagogy.',
    response: 'A targeted, peer-led professional development model equipping educators with instructional toolkits and mental health frameworks for complex classrooms.',
    pillars: [
      { title: 'SEE Learning Curriculum', desc: 'Social, Emotional & Ethical learning with Emory University & the Dalai Lama Trust.' },
      { title: 'Monthly Teachers\' Cafe', desc: 'Peer-driven spaces for teachers to decompress and co-design solutions.' },
      { title: 'Classroom Agreements', desc: 'Collaborative non-punitive methods fostering trust and inclusion.' },
      { title: 'State Curriculum Partnership', desc: 'Collaborating with State SCERTs to institutionalize teacher training.' }
    ],
    tags: ['SEE Learning', 'Teacher Well-being', 'Peer Mentorship'],
    photos: [
      { src: '/assets/programs/teachers-workshop.jpg', title: 'Teacher Capacity Building', caption: 'Educators engaging in experiential workshops on student-centric pedagogy.' },
      { src: '/assets/programs/teachers-facilitation.jpg', title: 'Peer-Led Coaching', caption: 'Facilitators and mentor teachers co-planning lessons.' },
      { src: '/assets/programs/teachers-cafe.jpg', title: 'Monthly Teachers\' Cafe', caption: 'A collaborative forum where teachers discuss burnout and innovations.' },
      { src: '/assets/programs/group-agreements.jpg', title: 'Classroom Norms', caption: 'Teachers learning to construct shared agreements with students.' },
      { src: '/assets/programs/mindfulness.jpg', title: 'Educator Mindfulness', caption: 'Practicing self-regulation techniques for calmer classrooms.' }
    ]
  },
  {
    id: 'fale-fale',
    title: 'Fale Fale Shiksha Muhim',
    tagline: 'Taking foundational education straight to rural doorsteps.',
    approach: 'Community Leadership',
    approachCategory: 'community',
    color: '#9B51E0',
    badgeClass: 'eco-card__cat--comm',
    location: 'Kotra & Gogunda, Rajasthan',
    cover: '/assets/programs/fale-fale.jpg',
    shortDesc: 'A localized, doorstep-delivery learning model that maps, trains, and deploys neighborhood youth to bridge foundational literacy deficits right inside children\'s homes.',
    stats: [
      { value: '5,000+', label: 'Children Reached' },
      { value: '150+', label: 'Youth Champions' },
      { value: '40+', label: 'Tribal Hamlets' }
    ],
    challenge: 'Geographic isolation in remote hamlets, agricultural migration, and household chores prevent first-generation learners from regular school attendance.',
    response: 'A localized doorstep learning model deploying trained local youth to run joyful learning circles at children\'s doorsteps across tribal hamlets.',
    pillars: [
      { title: 'Doorstep Learning Circles', desc: 'Micro-learning pods within 5 minutes of every child\'s doorstep.' },
      { title: 'Local Youth Leadership', desc: 'Upskilling tribal youth as community educators.' },
      { title: 'Hausla Well-being Practices', desc: 'Building resilience and emotional vocabulary among tribal children.' },
      { title: 'Kahani Utsav & Folk Stories', desc: 'Indigenous folklore and mother-tongue storytelling to spark literacy.' }
    ],
    tags: ['Doorstep Circles', 'Tribal Hamlets', 'Youth Champions'],
    photos: [
      { src: '/assets/programs/fale-fale.jpg', title: 'Doorstep Learning Circles', caption: 'Daily learning circles set up in village courtyards and community verandas.' },
      { src: '/assets/programs/settling-practice.jpg', title: 'Mindful Settling & Centering', caption: 'Youth leaders opening daily circles with grounding songs, breathing, and emotional awareness.' },
      { src: '/assets/programs/hausla-wellbeing.jpg', title: 'Hausla Well-being Circles', caption: 'Empowering children to articulate their feelings and develop resilience in difficult circumstances.' },
      { src: '/assets/programs/kahani-utsav.jpg', title: 'Kahani Utsav & Dialect Storytelling', caption: 'Children dramatizing tribal folklore in their local language, fostering linguistic identity.' },
      { src: '/assets/programs/joyful-learning.jpg', title: 'Foundational Numeracy & Literacy', caption: 'Tactile learning materials designed for first-generation rural and tribal learners.' },
      { src: '/assets/programs/classroom-facilitation.jpg', title: 'Youth Champions Mentorship', caption: 'Local youth taking ownership of community education and mentoring younger peers.' }
    ]
  },
  {
    id: 'learning-festivals',
    title: 'Learning Festivals',
    tagline: 'Where Learning Comes Alive — Explore. Experiment. Create. Collaborate. Celebrate Learning.',
    approach: 'Community Leadership',
    approachCategory: 'community',
    color: '#9B51E0',
    badgeClass: 'eco-card__cat--comm',
    location: 'Rajasthan, Bihar & Delhi',
    cover: '/assets/programs/learning-festivals/lf-student-writing.jpg',
    shortDesc: 'Experiential learning initiatives that create opportunities for children to discover their abilities through creativity, exploration, collaboration, and practical experiences beyond textbooks.',
    stats: [
      { value: '6,368+', label: 'Children Reached (Bihar)' },
      { value: '40', label: 'Associated Schools' },
      { value: '1,200+', label: 'Cumulative Festivals' },
      { value: 'Since 2017', label: 'Active Movement' }
    ],
    challenge: 'Conventional education often relies on rigid textbooks and exam pressures, leaving children without opportunities to question, experiment, investigate, imagine, or discover their own learning potential.',
    response: 'Initiated in June 2017, Learning Festivals challenge traditional classroom boundaries by bringing children, teachers, parents, and local youth together into joyful experiential spaces with 7 specialized studios and community problem-solving.',
    pillars: [
      { title: '7 Hands-on Learning Studios', desc: 'Immersive spaces across Science, Folk Arts, Theatre, Board Game Design, Music, Upcycling, and Media.' },
      { title: 'Samasya Samadhaan (Problem Solving)', desc: 'Children identify real school challenges, investigate causes, and build creative solutions (exemplified in Samastipur, Bihar).' },
      { title: 'Learning Festivals Internship', desc: 'College students and young professionals partner with local youth to co-facilitate studios and build leadership.' },
      { title: 'Community Learning Melas', desc: 'Vibrant exhibitions where parents, educators, and villagers celebrate children\'s achievements and creative confidence.' }
    ],
    studios: [
      { icon: '🔬', name: 'Science & Experimentation', desc: 'Children investigate scientific concepts, conduct experiments, build models, and explore how things work.' },
      { icon: '🎨', name: 'Visual Arts & Folk Arts', desc: 'Children express their imagination through drawing, painting, traditional art forms, and creative crafts connected to their surroundings.' },
      { icon: '🎭', name: 'Theatre & Storytelling', desc: 'Children develop confidence, imagination, and communication through dramatic expression, role-play, and storytelling circles.' },
      { icon: '🎲', name: 'Board Game Design', desc: 'Children explore logic, mathematics, patterns, strategy, and collaboration by creating and playing their own original games.' },
      { icon: '🎵', name: 'Music & Creative Expression', desc: 'Children explore rhythm, sound, movement, song, and artistic expression through individual and collaborative group activities.' },
      { icon: '♻️', name: 'Upcycling & Toy Making', desc: 'Children discover how everyday discarded materials (bottles, cardboard, fabric) can be transformed into creative, functional toys and objects.' },
      { icon: '🎬', name: 'Media & Filmmaking', desc: 'Children experiment with visual storytelling, mobile filmmaking, photography, and creative communication.' }
    ],
    howItWorks: [
      { step: '01', title: 'Understanding Context', desc: 'The process begins by understanding children\'s interests, learning needs, and the local community context.' },
      { step: '02', title: 'Creating Studios', desc: 'Different experiential learning spaces are established to introduce children to new ideas and creative mediums.' },
      { step: '03', title: 'Exploring & Experimenting', desc: 'Children explore activities, ask questions, test hypotheses, and learn deeply through firsthand experience.' },
      { step: '04', title: 'Creating Projects', desc: 'Children work individually or collaboratively to develop models, artwork, games, and tangible exhibits.' },
      { step: '05', title: 'Sharing Learning', desc: 'Children present their work, explain their reasoning, and communicate their solutions to peers and parents.' },
      { step: '06', title: 'Celebrating & Reflecting', desc: 'The festival celebrates children\'s participation, creativity, effort, and joy of learning across the whole community.' }
    ],
    samasyaSamadhaan: {
      title: 'Samasya Samadhaan — Learning Through Problem-Solving in Bihar',
      desc: 'In Bihar, Kshamtalaya\'s approach has evolved into Samasya Samadhaan. Children identify real challenges in their school environments, investigate root causes, and present working solutions. A landmark example was the Vidyapati Shiksha Mahaparv in Samastipur, Bihar featuring all 7 learning studios.'
    },
    internship: {
      title: 'Learning Festivals Internship',
      desc: 'Creating opportunities for college students and young professionals to work alongside local youth in facilitating experiential learning activities while developing facilitation, leadership, and empathy.'
    },
    tags: ['7 Studios', 'Samasya Samadhaan', 'Youth Mentorship', '1,200+ Festivals'],
    photos: [
      {
        src: '/assets/programs/learning-festivals/lf-student-writing.jpg',
        title: 'Joy of Discovery & Inquiry',
        caption: 'Children discovering the joy of learning through hands-on creative expression and inquiry-driven activities.'
      },
      {
        src: '/assets/programs/learning-festivals/lf-upcycling-toy.jpg',
        title: 'Upcycling & Toy Making Studio',
        caption: 'Children transforming everyday discarded materials into creative and functional toys, sparking curiosity.'
      },
      {
        src: '/assets/programs/learning-festivals/lf-group-project.jpg',
        title: 'Project-Based Collaboration',
        caption: 'Students working together on large-format charts, investigating community questions and sharing solutions.'
      },
      {
        src: '/assets/programs/learning-festivals/lf-creative-collaboration.jpg',
        title: 'Community Learning Studios',
        caption: 'Facilitators and students collaborating across science experiments, folk art, and interactive game design.'
      },
      {
        src: '/assets/programs/learning-festivals/lf-celebration-games.jpg',
        title: 'Movement, Play & Joyful Bonds',
        caption: 'Celebrating childhood through inclusive group games that nurture social-emotional skills and camaraderie.'
      },
      {
        src: '/assets/programs/learning-festivals/lf-community-mentor.jpg',
        title: 'Local Youth Leadership',
        caption: 'Grassroots Community Mentors guiding festival spaces rooted in local identity and cultural dignity.'
      },
      {
        src: '/assets/programs/learning-festivals/lf-classroom-studio.jpg',
        title: 'Focused Creative Spaces',
        caption: 'Classrooms transformed into vibrant creative studios where children explore patterns, crafts, and storytelling.'
      },
      {
        src: '/assets/programs/learning-festivals/lf-mentor-guidance.jpg',
        title: 'Peer Mentorship in Action',
        caption: 'Youth facilitators guiding students through inquiry, experimentation, and critical thinking.'
      },
      {
        src: '/assets/programs/learning-festivals/lf-circle-learning.jpg',
        title: 'Open-Air Reflection Circles',
        caption: 'Educators and children gathering outdoors to reflect, voice ideas, and celebrate collective effort.'
      },
      {
        src: '/assets/programs/learning-festivals/lf-facilitator-session.jpg',
        title: 'Facilitator Pedagogy Workshop',
        caption: 'Community facilitators training in experiential pedagogical toolkits prior to festival rollouts.'
      },
      {
        src: '/assets/programs/learning-festivals/lf-boys-smiling.jpg',
        title: 'Confidence & Creative Spark',
        caption: 'Young learners radiating happiness and self-belief during the festival celebrations.'
      },
      {
        src: '/assets/programs/learning-festivals/lf-educator-dialogue.jpg',
        title: 'Connecting School & Community',
        caption: 'Teachers and facilitators bridging classroom concepts with everyday community life.'
      }
    ]
  },
  {
    id: 'star-parents',
    title: 'STAR Parents Program',
    tagline: "Empowering parents to champion their children's education.",
    approach: 'Systems Excellence',
    approachCategory: 'systems',
    color: '#08B9DB',
    badgeClass: 'eco-card__cat--sys',
    location: 'Delhi (Adopted by MCD) & Rajasthan',
    cover: '/assets/programs/star-parents.jpg',
    shortDesc: 'A structural intervention that organizes and coaches parents to actively run School Management Committees, establishing a permanent system of civic oversight and at-home learning.',
    stats: [
      { value: '10,000+', label: 'Parent Network' },
      { value: 'MCD', label: 'Official Adoption' },
      { value: '100%', label: 'SMC Participation' }
    ],
    challenge: 'School Management Committees (SMCs) often exist only on paper, leaving parents alienated from schools and lacking agency in educational decisions.',
    response: 'A structural intervention organizing and coaching parents to actively run SMCs, creating permanent civic oversight and at-home learning support.',
    pillars: [
      { title: 'SMC Capacity & Governance', desc: 'Training parents on school budget audits and infrastructure oversight.' },
      { title: 'Home Learning Routines', desc: 'Non-literate friendly strategies to foster reading and dialogue at home.' },
      { title: 'MCD Delhi Institutionalization', desc: 'Formally adopted by Municipal Corporation of Delhi across school clusters.' },
      { title: 'Parent Leadership Circles', desc: 'Nurturing mother leaders who mobilize communities and drive enrollment.' }
    ],
    tags: ['SMC Empowerment', 'MCD Adopted', 'Civic Oversight'],
    photos: [
      { src: '/assets/programs/star-parents.jpg', title: 'Active Parent Committees', caption: 'Parents gathered to actively review attendance, nutrition, and school infrastructure.' },
      { src: '/assets/programs/star-parents-workshop.jpg', title: 'Parent Leadership Workshops', caption: 'Empowering mothers and guardians with tools to engage effectively in school governance.' },
      { src: '/assets/programs/parental-engagement.jpg', title: 'School-Community Dialogues', caption: 'Facilitating constructive, non-hierarchical conversations between educators and parents.' },
      { src: '/assets/programs/teachers-workshop.jpg', title: 'Joint Educator-Parent Forums', caption: 'Building a collaborative alliance between teachers and parents for child well-being.' }
    ]
  }
];

const APPROACH_TIPS = {
  all: 'demonstration,community,systems',
  demonstration: 'demonstration',
  community: 'community',
  systems: 'systems'
};

// ═══════════════════════════════════════════
// MAIN INIT
// ═══════════════════════════════════════════
export function initProgramsShowcase() {
  if (!document.getElementById('programs')) return;
  setupFilters();
  setupEcosystemNodes();
  setupCardInteractions();
  setupModal();
  setupLightbox();
}

// ═══════════════════════════════════════════
// ECOSYSTEM DIAGRAM NODES
// ═══════════════════════════════════════════
function setupEcosystemNodes() {
  const nodes = document.querySelectorAll('.eco-node');
  nodes.forEach(node => {
    node.addEventListener('click', () => {
      const cat = node.dataset.approach;
      if (!cat) return;
      // Trigger the matching filter
      const btn = document.querySelector(`.eco-filter-btn[data-filter="${cat}"]`);
      if (btn) btn.click();
      // Visually activate this node
      nodes.forEach(n => n.classList.remove('is-active'));
      node.classList.add('is-active');
    });
  });
}

// ═══════════════════════════════════════════
// FILTER BUTTONS
// ═══════════════════════════════════════════
function setupFilters() {
  const filterBtns = document.querySelectorAll('.eco-filter-btn');
  const cards = document.querySelectorAll('.eco-card');
  const nodes = document.querySelectorAll('.eco-node');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active button
      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      // Update grid filtered state
      const grid = document.getElementById('ecoCardsGrid');
      if (grid) {
        if (filter === 'all') {
          grid.classList.remove('is-filtered');
        } else {
          grid.classList.add('is-filtered');
        }
      }

      // Update ecosystem nodes highlighting
      nodes.forEach(n => {
        const nodeApproach = n.dataset.approach;
        if (filter === 'all' || nodeApproach === filter) {
          n.classList.add('is-active');
        } else {
          n.classList.remove('is-active');
        }
      });
      if (filter === 'all') {
        nodes.forEach(n => n.classList.remove('is-active'));
      }

      // Filter cards with animation
      let visibleCount = 0;
      let singleCard = null;
      cards.forEach(card => {
        const cat = card.dataset.category;
        card.classList.remove('is-solo');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('is-hidden');
          card.style.animation = 'ecoFadeSlideUp 0.45s ease forwards';
          visibleCount++;
          singleCard = card;
        } else {
          card.classList.add('is-hidden');
          card.style.animation = '';
        }
      });

      if (visibleCount === 1 && singleCard) {
        singleCard.classList.add('is-solo');
      }
    });
  });
}

// ═══════════════════════════════════════════
// CARD CLICK → OPEN MODAL
// ═══════════════════════════════════════════
function setupCardInteractions() {
  document.querySelectorAll('.eco-card').forEach(card => {
    const id = card.dataset.progId;
    const handler = (e) => { e.preventDefault(); openProgramModal(id); };
    card.addEventListener('click', handler);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProgramModal(id); }
    });
  });
}

// ═══════════════════════════════════════════
// MODAL STATE & SLIDESHOW ENGINE
// ═══════════════════════════════════════════
let currentProgIdx = 0;
let currentPhotoIdx = 0;
let currentPhotos = [];
let isAutoplayActive = true;
let isGalleryExpanded = false;
let slideshowTimer = null;
const SLIDE_INTERVAL = 3800; // 3.8s per slide

export function openProgramModal(progId) {
  const overlay = document.getElementById('progModalOverlay');
  if (!overlay) return;
  let idx = KSHAMTALAYA_PROGRAMS.findIndex(p => p.id === progId);
  if (idx === -1) idx = 0;
  renderModalContent(idx);
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const closeBtn = document.getElementById('progModalClose');
  if (closeBtn) closeBtn.focus();
}

export function closeProgramModal() {
  const overlay = document.getElementById('progModalOverlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  stopSlideshow();
}

function renderModalContent(idx) {
  currentProgIdx = idx;
  const p = KSHAMTALAYA_PROGRAMS[idx];
  if (!p) return;
  currentPhotos = p.photos || [];
  currentPhotoIdx = 0;

  const container = document.querySelector('.prog-modal-container');
  if (container) {
    container.style.setProperty('--modal-accent', p.color);
    container.classList.toggle('is-gallery-expanded', isGalleryExpanded);
  }

  // Badge color
  const badge = document.getElementById('progModalBadge');
  if (badge) {
    badge.textContent = p.approach;
    badge.style.background = p.color;
  }

  setText('progModalLocation', p.location, true);
  setText('progModalCounter', `${idx + 1} / ${KSHAMTALAYA_PROGRAMS.length}`);
  setText('progModalTitle', p.title);
  setText('progModalTagline', p.tagline);

  const statsEl = document.getElementById('progModalStats');
  if (statsEl) {
    statsEl.innerHTML = p.stats.map(s =>
      `<div class="prog-modal-stat-item"><div class="stat-num">${s.value}</div><div class="stat-lbl">${s.label}</div></div>`
    ).join('');
  }

  setText('progModalChallenge', p.challenge);
  setText('progModalResponse', p.response);

  const pillarsEl = document.getElementById('progModalPillars');
  if (pillarsEl) {
    pillarsEl.innerHTML = p.pillars.map(pl =>
      `<div class="prog-modal-pillar-card"><div class="prog-modal-pillar-icon"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div><div><h4>${pl.title}</h4><p>${pl.desc}</p></div></div>`
    ).join('');
  }

  // Rich Custom Sections (Studios, Process Timeline, Samasya Samadhaan Spotlight)
  const richEl = document.getElementById('progModalRich');
  if (richEl) {
    if (p.studios && p.studios.length) {
      richEl.innerHTML = `
        <div class="prog-modal-rich-block">
          <div class="prog-modal-section-title">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            Explore the 7 Learning Studios
          </div>
          <div class="prog-modal-studios-grid">
            ${p.studios.map(s => `
              <div class="prog-modal-studio-card">
                <span class="studio-card__icon">${s.icon}</span>
                <div class="studio-card__content">
                  <h5>${s.name}</h5>
                  <p>${s.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        ${p.howItWorks ? `
          <div class="prog-modal-rich-block">
            <div class="prog-modal-section-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              How a Learning Festival Works (6 Stages)
            </div>
            <div class="prog-modal-how-grid">
              ${p.howItWorks.map(h => `
                <div class="prog-modal-how-item">
                  <span class="how-step-num">${h.step}</span>
                  <div>
                    <h6>${h.title}</h6>
                    <p>${h.desc}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${p.samasyaSamadhaan ? `
          <div class="prog-modal-spotlight-card">
            <div class="spotlight-badge">BIHAR PROBLEM-SOLVING</div>
            <h5>${p.samasyaSamadhaan.title}</h5>
            <p>${p.samasyaSamadhaan.desc}</p>
          </div>
        ` : ''}
      `;
    } else {
      richEl.innerHTML = '';
    }
  }

  renderGallery();
}

function setText(id, text, isLoc) {
  const el = document.getElementById(id);
  if (!el) return;
  if (isLoc) {
    el.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> ${text}`;
  } else {
    el.textContent = text;
  }
}

// ═══════════════════════════════════════════
// GALLERY & AUTOMATIC SLIDESHOW ENGINE
// ═══════════════════════════════════════════
function renderGallery() {
  const countEl = document.getElementById('progModalGalleryCount');
  if (countEl) countEl.textContent = `${currentPhotos.length} Photos`;

  const thumbs = document.getElementById('progModalThumbs');
  if (thumbs && currentPhotos.length) {
    thumbs.innerHTML = currentPhotos.map((ph, i) =>
      `<button type="button" class="prog-modal-thumb-btn ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Photo ${i + 1}: ${ph.title}">
        <span class="thumb-badge">${String(i + 1).padStart(2, '0')}</span>
        <img src="${ph.src}" alt="${ph.title}" loading="lazy"/>
      </button>`
    ).join('');

    thumbs.querySelectorAll('.prog-modal-thumb-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.index, 10);
        updateFeaturedPhoto(idx);
        restartSlideTimer();
      });
    });
  }

  updateFeaturedPhoto(0);
  restartSlideTimer();
}

function updateFeaturedPhoto(idx) {
  if (!currentPhotos.length) return;
  currentPhotoIdx = (idx + currentPhotos.length) % currentPhotos.length;
  const ph = currentPhotos[currentPhotoIdx];
  if (!ph) return;

  const img = document.getElementById('progModalFeaturedImg');
  if (img) {
    img.style.opacity = '0.35';
    img.style.transform = 'scale(0.985)';
    img.src = ph.src;
    img.alt = ph.title;
    setTimeout(() => {
      img.style.opacity = '1';
      img.style.transform = 'scale(1)';
    }, 70);
  }

  setText('progModalCapTitle', ph.title);
  setText('progModalCapText', ph.caption);

  const idxBadge = document.getElementById('progModalPhotoIdxBadge');
  if (idxBadge) {
    idxBadge.textContent = `Photo ${String(currentPhotoIdx + 1).padStart(2, '0')} / ${String(currentPhotos.length).padStart(2, '0')}`;
  }

  // Update thumbnail active states & smooth center scroll
  const thumbBtns = document.querySelectorAll('.prog-modal-thumb-btn');
  thumbBtns.forEach((t, i) => {
    const isActive = i === currentPhotoIdx;
    t.classList.toggle('active', isActive);
    if (isActive) {
      t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  });
}

function startSlideshow() {
  stopSlideshow();
  if (!isAutoplayActive || currentPhotos.length <= 1) return;

  triggerProgressBarAnimation();

  slideshowTimer = setInterval(() => {
    advancePhoto(1, false);
  }, SLIDE_INTERVAL);

  updateAutoplayUI(true);
}

function stopSlideshow() {
  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
  }
  resetProgressBar();
}

function restartSlideTimer() {
  stopSlideshow();
  if (isAutoplayActive && currentPhotos.length > 1) {
    startSlideshow();
  }
}

function advancePhoto(delta, isUserAction = false) {
  updateFeaturedPhoto(currentPhotoIdx + delta);
  if (isUserAction) {
    restartSlideTimer();
  } else {
    triggerProgressBarAnimation();
  }
}

function toggleAutoplay() {
  isAutoplayActive = !isAutoplayActive;
  updateAutoplayUI(isAutoplayActive);
  if (isAutoplayActive) {
    startSlideshow();
  } else {
    stopSlideshow();
  }
}

function updateAutoplayUI(active) {
  const btn = document.getElementById('progGalleryPlayToggle');
  const label = document.getElementById('progGalleryPlayLabel');
  const icon = document.getElementById('progGalleryPlayIcon');
  const statusText = document.getElementById('progSlideshowStatusText');

  if (active) {
    if (btn) btn.classList.add('is-playing');
    if (label) label.textContent = 'Slideshow On';
    if (icon) {
      icon.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`;
    }
    if (statusText) statusText.innerHTML = `Auto-advancing every 4s &bull; Click any thumbnail to jump`;
  } else {
    if (btn) btn.classList.remove('is-playing');
    if (label) label.textContent = 'Slideshow Paused';
    if (icon) {
      icon.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;
    }
    if (statusText) statusText.innerHTML = `Paused &bull; Click play or thumbnails to explore`;
  }
}

function triggerProgressBarAnimation() {
  const bar = document.getElementById('progGalleryProgressBar');
  if (!bar) return;
  bar.style.transition = 'none';
  bar.style.width = '0%';
  void bar.offsetWidth; // Force reflow
  if (isAutoplayActive) {
    bar.style.transition = `width ${SLIDE_INTERVAL}ms linear`;
    bar.style.width = '100%';
  }
}

function resetProgressBar() {
  const bar = document.getElementById('progGalleryProgressBar');
  if (bar) {
    bar.style.transition = 'none';
    bar.style.width = '0%';
  }
}

function toggleGallerySize() {
  isGalleryExpanded = !isGalleryExpanded;
  const container = document.querySelector('.prog-modal-container');
  const label = document.getElementById('progGallerySizeLabel');
  const icon = document.getElementById('progGallerySizeIcon');

  if (container) {
    container.classList.toggle('is-gallery-expanded', isGalleryExpanded);
  }

  if (isGalleryExpanded) {
    if (label) label.textContent = 'Compact View';
    if (icon) {
      icon.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="10" y1="14" x2="3" y2="21"/></svg>`;
    }
  } else {
    if (label) label.textContent = 'Enlarge Photo';
    if (icon) {
      icon.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
    }
  }
}

// ═══════════════════════════════════════════
// MODAL EVENTS
// ═══════════════════════════════════════════
function setupModal() {
  const overlay = document.getElementById('progModalOverlay');
  const closeBtn = document.getElementById('progModalClose');
  const prevBtn = document.getElementById('progModalPrev');
  const nextBtn = document.getElementById('progModalNext');
  const featured = document.getElementById('progModalFeaturedBox');
  const playToggle = document.getElementById('progGalleryPlayToggle');
  const sizeToggle = document.getElementById('progGallerySizeToggle');
  const slidePrev = document.getElementById('progGallerySlidePrev');
  const slideNext = document.getElementById('progGallerySlideNext');
  const zoomTrigger = document.getElementById('progModalZoomTrigger');

  if (closeBtn) closeBtn.addEventListener('click', closeProgramModal);
  if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) closeProgramModal(); });
  if (prevBtn) prevBtn.addEventListener('click', () => renderModalContent((currentProgIdx - 1 + KSHAMTALAYA_PROGRAMS.length) % KSHAMTALAYA_PROGRAMS.length));
  if (nextBtn) nextBtn.addEventListener('click', () => renderModalContent((currentProgIdx + 1) % KSHAMTALAYA_PROGRAMS.length));

  if (playToggle) playToggle.addEventListener('click', (e) => { e.stopPropagation(); toggleAutoplay(); });
  if (sizeToggle) sizeToggle.addEventListener('click', (e) => { e.stopPropagation(); toggleGallerySize(); });
  if (slidePrev) slidePrev.addEventListener('click', (e) => { e.stopPropagation(); advancePhoto(-1, true); });
  if (slideNext) slideNext.addEventListener('click', (e) => { e.stopPropagation(); advancePhoto(1, true); });
  if (zoomTrigger) zoomTrigger.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(currentPhotoIdx); });
  if (featured) featured.addEventListener('click', (e) => {
    // Only open lightbox if not clicking an interactive control
    if (!e.target.closest('button')) {
      openLightbox(currentPhotoIdx);
    }
  });

  // Pause slideshow on hover
  if (featured) {
    featured.addEventListener('mouseenter', () => {
      if (isAutoplayActive && slideshowTimer) {
        clearInterval(slideshowTimer);
        slideshowTimer = null;
        const bar = document.getElementById('progGalleryProgressBar');
        if (bar) {
          const compW = window.getComputedStyle(bar).width;
          bar.style.transition = 'none';
          bar.style.width = compW;
        }
        const statusText = document.getElementById('progSlideshowStatusText');
        if (statusText) statusText.innerHTML = `Paused (hovered) &bull; Move mouse away to resume`;
      }
    });

    featured.addEventListener('mouseleave', () => {
      if (isAutoplayActive) {
        restartSlideTimer();
        const statusText = document.getElementById('progSlideshowStatusText');
        if (statusText) statusText.innerHTML = `Auto-advancing every 4s &bull; Click any thumbnail to jump`;
      }
    });
  }

  window.addEventListener('keydown', e => {
    const lbActive = document.getElementById('progLightboxOverlay')?.classList.contains('active');
    const mdActive = overlay?.classList.contains('active');
    if (lbActive) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLBPhoto();
      if (e.key === 'ArrowRight') nextLBPhoto();
    } else if (mdActive) {
      if (e.key === 'Escape') closeProgramModal();
      if (e.key === 'ArrowLeft') advancePhoto(-1, true);
      if (e.key === 'ArrowRight') advancePhoto(1, true);
    }
  });
}

// ═══════════════════════════════════════════
// LIGHTBOX
// ═══════════════════════════════════════════
function setupLightbox() {
  const lb = document.getElementById('progLightboxOverlay');
  document.getElementById('progLightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('progLightboxPrev')?.addEventListener('click', prevLBPhoto);
  document.getElementById('progLightboxNext')?.addEventListener('click', nextLBPhoto);
  if (lb) lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('prog-lightbox-content')) closeLightbox(); });
}

function openLightbox(idx) {
  stopSlideshow();
  currentPhotoIdx = idx;
  renderLB();
  const lb = document.getElementById('progLightboxOverlay');
  if (lb) { lb.classList.add('active'); lb.setAttribute('aria-hidden', 'false'); }
}

function closeLightbox() {
  const lb = document.getElementById('progLightboxOverlay');
  if (lb) { lb.classList.remove('active'); lb.setAttribute('aria-hidden', 'true'); }
  if (isAutoplayActive) {
    restartSlideTimer();
  }
}

function renderLB() {
  const ph = currentPhotos[currentPhotoIdx];
  if (!ph) return;
  const img = document.getElementById('progLightboxImg');
  if (img) { img.src = ph.src; img.alt = ph.title; }
  setText('progLightboxTitle', ph.title);
  setText('progLightboxCaption', ph.caption);
  setText('progLightboxCounter', `${currentPhotoIdx + 1} / ${currentPhotos.length}`);
}

function prevLBPhoto() { currentPhotoIdx = (currentPhotoIdx - 1 + currentPhotos.length) % currentPhotos.length; renderLB(); }
function nextLBPhoto() { currentPhotoIdx = (currentPhotoIdx + 1) % currentPhotos.length; renderLB(); }

// Global access
if (typeof window !== 'undefined') {
  window.openProgramModal = openProgramModal;
  window.closeProgramModal = closeProgramModal;
}
