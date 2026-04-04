// Smooth scroll
document.querySelectorAll('a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});

// Button click
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    alert("We’ll connect with you soon!");
  });
});
