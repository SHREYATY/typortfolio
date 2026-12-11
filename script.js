const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
document.getElementById('year').textContent = new Date().getFullYear();

const projectDetails = {
  shesafe: {
    title: 'SHE SAFE',
    label: 'SAFETY TECHNOLOGY',
    text: 'A smart women’s safety and emergency response app concept. The proposed experience focuses on fast access to loud or silent SOS, sharing live location with trusted contacts, and sending emergency alerts. The design goal is to make help easier to reach when time matters.'
  },
  emotisense: {
    title: 'EmotiSense',
    label: 'AI / MACHINE LEARNING',
    text: 'An emotion recognition system concept exploring how artificial intelligence can identify emotional cues and support more responsive digital experiences. The broader idea brings together AI/ML, computer vision and language-based interaction.'
  },
  campuspulse: {
    title: 'CampusPulse',
    label: 'SMART CAMPUS',
    text: 'A smart campus event recommender concept that helps students discover relevant technical talks, workshops, hackathons and club activities based on their interests and preferences.'
  }
};
const dialog = document.getElementById('projectDialog');
document.querySelectorAll('.project-more').forEach(button => button.addEventListener('click', () => {
  const data = projectDetails[button.dataset.project];
  document.getElementById('dialogTitle').textContent = data.title;
  document.getElementById('dialogLabel').textContent = data.label;
  document.getElementById('dialogText').textContent = data.text;
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Portfolio enquiry from ${form.get('name')}`);
  const body = encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`);
  window.location.href = `mailto:shreyatysak@gmail.com?subject=${subject}&body=${body}`;
});
