/* ==========================================================================
   SCRIPT PRINCIPAL — PORTFOLIO TRISTAN MICHEL
   Compatible exécution locale (file://) sans modules ni requêtes externes
   ========================================================================== */

// Catalogue des projets ordonné selon les numéros de dossiers dans media/
const PORTFOLIO_PROJECTS = [
  {
    "id": "diorama",
    "number": "01",
    "title": "Diorama",
    "description": "Voici mon premier diorama, réalisé en une trentaine d’heures environ. L’objectif était de concevoir une île flottante stylisée, inspirée de Tatooine, intégrant divers éléments issus de l’univers de Star Wars. Ce projet m’a permis d’explorer la création d’environnements et l’intégration d’objets, tout en développant une scène cohérente puisant son inspiration dans cet univers de science-fiction emblématique.",
    "cover": "media/1 Diorama/Rendu Diorama.jpg",
    "media": [
      {
        "src": "media/1 Diorama/Rendu Diorama.jpg",
        "type": "image",
        "caption": "Rendu final"
      },
      {
        "src": "media/1 Diorama/1 Diorama_turn.webm",
        "type": "video",
        "caption": "Diorama turn"
      },
      {
        "src": "media/1 Diorama/2 Diorama_Tie.webm",
        "type": "video",
        "caption": "Diorama Tie"
      },
      {
        "src": "media/1 Diorama/3 Diorama_R2.webm",
        "type": "video",
        "caption": "Diorama R2"
      },
      {
        "src": "media/1 Diorama/4 Diorama_LS.webm",
        "type": "video",
        "caption": "Diorama LS"
      },
      {
        "src": "media/1 Diorama/5 Diorama_build2.jpg",
        "type": "image",
        "caption": "Diorama build2"
      },
      {
        "src": "media/1 Diorama/6 Diorama_Tie.jpg",
        "type": "image",
        "caption": "Diorama Tie"
      },
      {
        "src": "media/1 Diorama/7 Diorama_R2.jpg",
        "type": "image",
        "caption": "Diorama R2"
      },
      {
        "src": "media/1 Diorama/8 Diorama_LS.jpg",
        "type": "image",
        "caption": "Diorama LS"
      }
    ]
  },
  {
    "id": "buste",
    "number": "02",
    "title": "Buste",
    "description": "Voici la création de mon buste inspiré de Blasphemous : je l’ai d’abord sculpté, puis j’ai effectué une retopologie, avant de créer les textures et de l’importer dans Unreal Engine.",
    "cover": "media/2 Buste/Rendu Buste.jpg",
    "media": [
      {
        "src": "media/2 Buste/Rendu Buste.jpg",
        "type": "image",
        "caption": "Rendu final"
      },
      {
        "src": "media/2 Buste/1 Buste_turn.webm",
        "type": "video",
        "caption": "Buste turn"
      },
      {
        "src": "media/2 Buste/2 Buste_steps.jpg",
        "type": "image",
        "caption": "Buste steps"
      },
      {
        "src": "media/2 Buste/3 Buste_sculpt.jpg",
        "type": "image",
        "caption": "Buste sculpt"
      }
    ]
  },
  {
    "id": "bat",
    "number": "03",
    "title": "Bat",
    "description": "Voici mon premier projet personnel. J’y ai consacré environ quinze heures, en travaillant un peu chaque jour pendant près d’une semaine.",
    "cover": "media/3 Bat/Rendu Bat.jpg",
    "media": [
      {
        "src": "media/3 Bat/Rendu Bat.jpg",
        "type": "image",
        "caption": "Rendu final"
      },
      {
        "src": "media/3 Bat/1 Bat_animation.webm",
        "type": "video",
        "caption": "Bat animation"
      },
      {
        "src": "media/3 Bat/2 Bat_steps.jpg",
        "type": "image",
        "caption": "Bat steps"
      },
      {
        "src": "media/3 Bat/3 Bat_turn.webm",
        "type": "video",
        "caption": "Bat turn"
      },
      {
        "src": "media/3 Bat/4 Bat_textures.jpg",
        "type": "image",
        "caption": "Bat textures"
      },
      {
        "src": "media/3 Bat/5 Bat_sculpt.jpg",
        "type": "image",
        "caption": "Bat sculpt"
      }
    ]
  },
  {
    "id": "shadow-chibi",
    "number": "04",
    "title": "Shadow Chibi",
    "description": "Voici un petit projet de sculpture rapide réalisé en 5 heures.",
    "cover": "media/4 Shadow Chibi/Rendu Shadow_Chibi.jpg",
    "media": [
      {
        "src": "media/4 Shadow Chibi/Rendu Shadow_Chibi.jpg",
        "type": "image",
        "caption": "Rendu final"
      },
      {
        "src": "media/4 Shadow Chibi/1 Shadow_Chibi_render.jpg",
        "type": "image",
        "caption": "Shadow Chibi render"
      }
    ]
  },
  {
    "id": "dekukid",
    "number": "05",
    "title": "Dekukid",
    "description": "Voici un petit projet de sculpture réalisé dans ZBrush.",
    "cover": "media/5 Dekukid/Rendu Dekukid.jpg",
    "media": [
      {
        "src": "media/5 Dekukid/Rendu Dekukid.jpg",
        "type": "image",
        "caption": "Rendu final"
      },
      {
        "src": "media/5 Dekukid/1 Dekukid_render.jpg",
        "type": "image",
        "caption": "Dekukid render"
      },
      {
        "src": "media/5 Dekukid/2 Dekukid_render.jpg",
        "type": "image",
        "caption": "Dekukid render"
      }
    ]
  },
  {
    "id": "shuriken",
    "number": "06",
    "title": "Shuriken",
    "description": "Voici un petit projet de modélisation réalisé dans Blender.",
    "cover": "media/6 Shuriken/Rendu Shuriken.jpg",
    "media": [
      {
        "src": "media/6 Shuriken/Rendu Shuriken.jpg",
        "type": "image",
        "caption": "Rendu final"
      },
      {
        "src": "media/6 Shuriken/1 Shuriken_render.jpg",
        "type": "image",
        "caption": "Shuriken render"
      }
    ]
  }
];

document.addEventListener('DOMContentLoaded', function () {
  // Adresse reconstruite côté navigateur pour éviter qu'elle soit exposée
  // directement dans le HTML aux robots d'indexation les plus simples.
  const emailLink = document.getElementById('contact-email');
  if (emailLink) {
    const emailAddress = [116, 114, 115, 116, 110, 109, 105, 99, 104, 101, 108, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109]
      .map(function (code) { return String.fromCharCode(code); })
      .join('');
    emailLink.textContent = emailAddress;
    emailLink.href = 'mailto:' + emailAddress;
    emailLink.setAttribute('aria-label', 'Envoyer un e-mail à ' + emailAddress);
  }

  // 1. Gestion de l'animation d'entrée au chargement
  const introLoader = document.getElementById('intro-loader');
  if (introLoader) {
    setTimeout(function () {
      introLoader.classList.add('is-hidden');
    }, 1000);
  }

  // 2. Références aux vues et éléments de navigation
  const mainView = document.getElementById('main-view');
  const detailView = document.getElementById('project-detail-view');
  const portfolioGrid = document.getElementById('portfolio-grid');
  const backToPortfolioBtn = document.getElementById('back-to-portfolio');
  const detailNumber = document.getElementById('project-detail-number');
  const detailTitle = document.getElementById('project-detail-title');
  const detailHeader = document.querySelector('.project-detail-header');
  const detailMedia = document.getElementById('project-detail-media');

  const menuToggle = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');
  const navLinks = document.querySelectorAll('.nav-link');
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  let currentScrollAnimation = null;
  let savedPortfolioScrollY = 0;

  // 3. Galerie décorative de la Home : rendus principaux, sans interaction
  const homeGallery = document.getElementById('home-gallery');
  if (homeGallery) {
    PORTFOLIO_PROJECTS.forEach(function (project, index) {
      const frame = document.createElement('figure');
      frame.className = 'home-art-frame home-art-frame-' + (index + 1);

      const image = document.createElement('img');
      image.src = project.cover;
      image.alt = 'Rendu principal du projet ' + project.title;
      image.loading = 'lazy';
      image.draggable = false;

      frame.appendChild(image);
      homeGallery.appendChild(frame);
    });
  }

  // 4. Génération des cartes de la section Portfolio (images "Rendu" dans l'ordre)
  if (portfolioGrid) {
    PORTFOLIO_PROJECTS.forEach(function (project) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'project-card';
      card.setAttribute('aria-label', 'Voir le projet ' + project.title);

      card.innerHTML =
        '<div class="project-thumb-wrapper">' +
          '<img class="project-thumb" src="' + project.cover + '" alt="' + project.title + '" loading="lazy">' +
        '</div>' +
        '<div class="project-card-info">' +
          '<span class="project-card-title">' + project.title + '</span>' +
        '</div>';

      card.addEventListener('click', function () {
        openProjectDetail(project);
      });

      portfolioGrid.appendChild(card);
    });
  }

  // 4 bis. Lightbox : agrandissement d'une image au clic
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image agrandie');
  lightbox.innerHTML =
    '<button type="button" class="lightbox-btn lightbox-close" aria-label="Fermer">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
    '</button>' +
    '<button type="button" class="lightbox-btn lightbox-prev" aria-label="Image précédente">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>' +
    '</button>' +
    '<button type="button" class="lightbox-btn lightbox-next" aria-label="Image suivante">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 6 15 12 9 18"></polyline></svg>' +
    '</button>' +
    '<figure class="lightbox-figure">' +
      '<img class="lightbox-img" alt="">' +
      '<figcaption class="lightbox-caption"></figcaption>' +
    '</figure>';
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const lightboxPrev = lightbox.querySelector('.lightbox-prev');
  const lightboxNext = lightbox.querySelector('.lightbox-next');
  let lightboxList = [];
  let lightboxIndex = 0;

  function showLightboxImage(index) {
    const count = lightboxList.length;
    lightboxIndex = (index + count) % count;
    const current = lightboxList[lightboxIndex];
    lightboxImg.src = current.src;
    lightboxImg.alt = current.alt;
    lightboxCaption.textContent = current.caption;
    lightboxPrev.hidden = lightboxNext.hidden = count < 2;
  }

  function openLightbox(list, index) {
    lightboxList = list;
    showLightboxImage(index);
    lightbox.classList.add('is-open');
    document.body.classList.add('lightbox-open');
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
  }

  lightbox.addEventListener('click', function (event) {
    // Un clic sur le fond (hors image et boutons) ferme l'agrandissement
    if (event.target === lightbox || event.target.classList.contains('lightbox-figure')) {
      closeLightbox();
    }
  });
  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', function () { showLightboxImage(lightboxIndex - 1); });
  lightboxNext.addEventListener('click', function () { showLightboxImage(lightboxIndex + 1); });
  lightboxImg.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', function (event) {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    else if (event.key === 'ArrowLeft') showLightboxImage(lightboxIndex - 1);
    else if (event.key === 'ArrowRight') showLightboxImage(lightboxIndex + 1);
  });

  // 4. Ouverture et fermeture de la page détail d'un projet
  function openProjectDetail(project) {
    savedPortfolioScrollY = window.pageYOffset || document.documentElement.scrollTop;

    if (detailNumber) detailNumber.textContent = '';
    detailTitle.textContent = project.title;
    let description = document.getElementById('project-detail-description');
    if (!description && detailHeader) {
      description = document.createElement('p');
      description.id = 'project-detail-description';
      description.className = 'project-detail-description';
      detailHeader.appendChild(description);
    }
    if (description) {
      description.textContent = project.description || '';
      description.hidden = !project.description;
    }
    detailMedia.innerHTML = '';
    detailMedia.classList.remove('project-media-stack--horizontal');

    const isVertical = ['shadow-chibi', 'dekukid'].includes(project.id);
    const isOdd = project.media.length % 2 === 1;
    const lightboxItems = [];

    // Rangées de 2 : si le nombre d'éléments est impair, le rendu final (1er) prend toute la largeur
    // (projets horizontaux) ou le dernier élément est centré (projets verticaux)
    project.media.forEach(function (item, idx) {
      const figure = document.createElement('figure');
      let classes = 'project-media-item';
      if (isVertical) classes += ' project-media-item--compact';
      if (isOdd && !isVertical && idx === 0) classes += ' project-media-item--wide';
      if (isOdd && isVertical && idx === project.media.length - 1) classes += ' project-media-item--alone';
      figure.className = classes;

      if (item.type === 'video') {
        figure.innerHTML =
          '<video src="' + item.src + '" controls loop muted playsinline preload="metadata"></video>' +
          '<figcaption class="project-media-caption">' +
            '<span>' + item.caption + '</span>' +
          '</figcaption>';
      } else {
        const lightboxIndex = lightboxItems.length;
        lightboxItems.push({ src: item.src, caption: item.caption, alt: project.title + ' — ' + item.caption });
        figure.innerHTML =
          '<img src="' + item.src + '" alt="' + project.title + ' — ' + item.caption + '" loading="lazy">' +
          '<figcaption class="project-media-caption">' +
            '<span>' + item.caption + '</span>' +
          '</figcaption>';
        figure.querySelector('img').addEventListener('click', function () {
          openLightbox(lightboxItems, lightboxIndex);
        });
      }

      detailMedia.appendChild(figure);
    });

    mainView.hidden = true;
    detailView.hidden = false;
    window.scrollTo(0, 0);

    // Garde "Portfolio" en évidence dans le volet latéral gauche
    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === 'portfolio') {
        link.classList.add('active');
      }
    });
  }

  function closeProjectDetail(restoreScroll) {
    if (detailView.hidden) return;
    closeLightbox();

    // Met en pause toute vidéo en cours de lecture avant de quitter
    const videos = detailMedia.querySelectorAll('video');
    videos.forEach(function (v) {
      v.pause();
    });

    detailView.hidden = true;
    mainView.hidden = false;

    if (restoreScroll) {
      window.scrollTo(0, savedPortfolioScrollY);
    }
    updateActiveLink();
  }

  if (backToPortfolioBtn) {
    backToPortfolioBtn.addEventListener('click', function () {
      closeProjectDetail(true);
    });
  }

  // 5. Animation de défilement fluide (smooth scroll) pilotée par requestAnimationFrame
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function smoothScrollTo(targetElement, duration) {
    if (currentScrollAnimation) {
      cancelAnimationFrame(currentScrollAnimation);
    }

    const isMobile = window.innerWidth <= 768;
    const headerOffset = isMobile ? 60 : 0;
    const startY = window.pageYOffset || document.documentElement.scrollTop;
    const targetY = targetElement.getBoundingClientRect().top + startY - headerOffset;
    const distance = targetY - startY;
    const startTime = performance.now();

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * easedProgress);

      if (progress < 1) {
        currentScrollAnimation = requestAnimationFrame(step);
      } else {
        currentScrollAnimation = null;
      }
    }

    currentScrollAnimation = requestAnimationFrame(step);
  }

  anchorLinks.forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1) {
        // Si on est sur une page projet, on revient d'abord à la vue principale
        if (!detailView.hidden) {
          closeProjectDetail(false);
        }

        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          event.preventDefault();
          smoothScrollTo(targetSection, 650);
        }
      }

      // Ferme le menu mobile si ouvert
      if (sidebar && sidebar.classList.contains('is-open')) {
        sidebar.classList.remove('is-open');
        if (menuToggle) {
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.textContent = 'Menu';
        }
      }
    });
  });

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function () {
      const isOpen = sidebar.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.textContent = isOpen ? 'Fermer' : 'Menu';
    });
  }

  // 6. Mise en évidence du lien actif selon la section affichée à l'écran
  const sections = document.querySelectorAll('.section');

  function updateActiveLink() {
    if (!detailView.hidden) return;

    let currentSectionId = '';
    const scrollPosition = (window.pageYOffset || document.documentElement.scrollTop) + window.innerHeight * 0.35;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === currentSectionId) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();

  // 7. La section Contact utilise désormais des liens directs (mail, réseaux et CV).

  // 8. Constellation autonome dans le volet gauche (indépendante du scroll)
  const sidebarCanvas = document.getElementById('sidebar-constellation');
  if (sidebarCanvas) {
    const sCtx = sidebarCanvas.getContext('2d');
    let sWidth = 0;
    let sHeight = 0;
    let sStars = [];

    function initSidebarStars() {
      const rect = sidebarCanvas.parentElement.getBoundingClientRect();
      sWidth = Math.max(1, Math.floor(rect.width));
      sHeight = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      sidebarCanvas.width = sWidth * dpr;
      sidebarCanvas.height = sHeight * dpr;
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = 22;
      sStars = Array.from({ length: count }, function (_, i) {
        return {
          x: ((i * 73 + 29) % 100) / 100 * sWidth,
          y: ((i * 137 + 53) % 100) / 100 * sHeight,
          vx: (Math.cos(i * 1.7) * 0.22),
          vy: (Math.sin(i * 2.3) * 0.22),
          r: 1.1 + (i % 3) * 0.55,
          phase: i * 0.85,
          speed: 0.018 + (i % 4) * 0.005
        };
      });
    }

    function renderSidebarConstellation() {
      sCtx.clearRect(0, 0, sWidth, sHeight);
      const maxDist = 92;

      for (let i = 0; i < sStars.length; i++) {
        const a = sStars[i];
        a.x += a.vx;
        a.y += a.vy;
        a.phase += a.speed;

        if (a.x < 8) { a.x = 8; a.vx *= -1; }
        if (a.x > sWidth - 8) { a.x = sWidth - 8; a.vx *= -1; }
        if (a.y < 8) { a.y = 8; a.vy *= -1; }
        if (a.y > sHeight - 8) { a.y = sHeight - 8; a.vy *= -1; }

        for (let j = i + 1; j < sStars.length; j++) {
          const b = sStars[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22;
            sCtx.strokeStyle = 'rgba(0, 212, 255, ' + alpha.toFixed(3) + ')';
            sCtx.lineWidth = 0.7;
            sCtx.beginPath();
            sCtx.moveTo(a.x, a.y);
            sCtx.lineTo(b.x, b.y);
            sCtx.stroke();
          }
        }

        const pulse = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(a.phase));
        sCtx.fillStyle = 'rgba(200, 244, 255, ' + pulse.toFixed(3) + ')';
        sCtx.beginPath();
        sCtx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        sCtx.fill();
      }

      requestAnimationFrame(renderSidebarConstellation);
    }

    initSidebarStars();
    window.addEventListener('resize', initSidebarStars);
    requestAnimationFrame(renderSidebarConstellation);
  }

  // 9. Constellation réactive au défilement de la page sur le fond principal
  const mainCanvas = document.getElementById('main-constellation');
  if (mainCanvas) {
    const mCtx = mainCanvas.getContext('2d');
    let mWidth = 0;
    let mHeight = 0;
    let mStars = [];
    let targetScrollRatio = 0;
    let currentScrollRatio = 0;

    function updateTargetScroll() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScrollRatio = Math.min(1, Math.max(0, scrollTop / maxScroll));
    }

    function initMainStars() {
      const rect = mainCanvas.getBoundingClientRect();
      mWidth = Math.max(1, Math.floor(rect.width));
      mHeight = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      mainCanvas.width = mWidth * dpr;
      mainCanvas.height = mHeight * dpr;
      mCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = mWidth * mHeight;
      const starCount = Math.min(72, Math.max(36, Math.floor(area / 22000)));

      mStars = Array.from({ length: starCount }, function (_, idx) {
        const seed1 = Math.sin(idx * 12.9898) * 43758.5453;
        const seed2 = Math.sin(idx * 78.233) * 43758.5453;
        const seed3 = Math.sin(idx * 45.164) * 43758.5453;
        const rx = seed1 - Math.floor(seed1);
        const ry = seed2 - Math.floor(seed2);
        const rBand = seed3 - Math.floor(seed3);

        return {
          baseX: rx * mWidth,
          baseY: ry * mHeight,
          x: rx * mWidth,
          y: ry * mHeight,
          driftX: (rx - 0.5) * 0.24,
          driftY: (ry - 0.5) * 0.24,
          radius: 1.1 + (idx % 3) * 0.65,
          scrollCenter: rBand,
          scrollSpread: 0.16 + (idx % 4) * 0.045,
          scrollPolarity: idx % 2 === 0 ? 1 : -1,
          phase: idx * 0.7
        };
      });
    }

    function renderMainConstellation() {
      currentScrollRatio += (targetScrollRatio - currentScrollRatio) * 0.08;
      mCtx.clearRect(0, 0, mWidth, mHeight);

      const maxLinkDist = Math.min(165, Math.max(115, mWidth * 0.13));

      // Calcule l'activation de chaque étoile selon sa bande de défilement
      for (let i = 0; i < mStars.length; i++) {
        const s = mStars[i];
        s.phase += 0.012;
        s.baseX += s.driftX;
        s.baseY += s.driftY;

        if (s.baseX < 0) s.baseX += mWidth;
        if (s.baseX > mWidth) s.baseX -= mWidth;
        if (s.baseY < 0) s.baseY += mHeight;
        if (s.baseY > mHeight) s.baseY -= mHeight;

        const delta = Math.abs(currentScrollRatio - s.scrollCenter);
        const bandMatch = Math.max(0, 1 - delta / s.scrollSpread);
        const smoothBand = bandMatch * bandMatch * (3 - 2 * bandMatch);

        // Certaines étoiles s'éclaircissent au passage du scroll, d'autres s'éteignent
        const rawEnergy = s.scrollPolarity > 0
          ? 0.14 + smoothBand * 0.86
          : 0.85 - smoothBand * 0.73;

        s.energy = Math.min(1, Math.max(0.08, rawEnergy));
        s.x = s.baseX + Math.cos(s.phase) * 5;
        s.y = s.baseY + Math.sin(s.phase * 0.85) * 5;
      }

      // Lignes fines apparaissant ou disparaissant selon la proximité et l'énergie des étoiles
      for (let i = 0; i < mStars.length; i++) {
        const a = mStars[i];
        for (let j = i + 1; j < mStars.length; j++) {
          const b = mStars[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxLinkDist) {
            const pairEnergy = Math.min(a.energy, b.energy);
            const proximity = 1 - dist / maxLinkDist;
            const lineAlpha = proximity * pairEnergy * 0.34;

            if (lineAlpha > 0.015) {
              mCtx.strokeStyle = 'rgba(0, 212, 255, ' + lineAlpha.toFixed(3) + ')';
              mCtx.lineWidth = 0.65 + pairEnergy * 0.45;
              mCtx.beginPath();
              mCtx.moveTo(a.x, a.y);
              mCtx.lineTo(b.x, b.y);
              mCtx.stroke();
            }
          }
        }
      }

      // Dessin des étoiles
      for (let i = 0; i < mStars.length; i++) {
        const s = mStars[i];
        const r = s.radius * (0.75 + s.energy * 0.55);
        const alpha = 0.14 + s.energy * 0.78;

        mCtx.fillStyle = s.energy > 0.62
          ? 'rgba(145, 236, 255, ' + alpha.toFixed(3) + ')'
          : 'rgba(180, 210, 235, ' + alpha.toFixed(3) + ')';
        mCtx.beginPath();
        mCtx.arc(s.x, s.y, r, 0, Math.PI * 2);
        mCtx.fill();
      }

      requestAnimationFrame(renderMainConstellation);
    }

    initMainStars();
    updateTargetScroll();
    window.addEventListener('resize', function () {
      initMainStars();
      updateTargetScroll();
    });
    window.addEventListener('scroll', updateTargetScroll, { passive: true });
    requestAnimationFrame(renderMainConstellation);
  }

});
