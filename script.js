// --- 7. Animasi Flow Step (Cara Kerja) ---
gsap.from('.flow-step', {
  opacity: 0,
  y: 60,
  stagger: 0.15,
  duration: 0.8,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.flow',
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
});

// --- 8. Animasi Analogi ---
gsap.from('.analogy', {
  opacity: 0,
  scale: 0.95,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.analogy',
    start: 'top 85%',
    toggleActions: 'play none none reverse',
  },
});

// --- 9. Animasi Concept Card ---
gsap.from('.concept-card', {
  opacity: 0,
  y: 70,
  scale: 0.94,
  stagger: 0.1,
  duration: 0.9,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.concept-grid',
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
});

// --- 10. Animasi Code Demo ---
gsap.from('.code-demo', {
  opacity: 0,
  y: 50,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.code-demo',
    start: 'top 85%',
    toggleActions: 'play none none reverse',
  },
});