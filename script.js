const cardObserver50 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    entry.target.classList.add('is-visible');
  });
}, {threshold: 0.5});

const cardObserver01 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    entry.target.classList.remove('is-visible');
  });
}, {threshold: 0.01});

const numberObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numberElement = entry.target;
      const value = parseInt(numberElement.getAttribute('value'));
      numberElement.style.setProperty('--num', value);
    }
  });
}, {threshold: 0.7});

document.querySelectorAll('.card').forEach(card => {
  cardObserver50.observe(card);
  cardObserver01.observe(card);
});
document.querySelectorAll('.number').forEach(number => {
  numberObserver.observe(number);
});

window.onscroll = function() {
  const header = document.querySelector('header');
  const scrollValue = window.scrollY;
  
  // Divide scroll distance by a threshold (e.g., 300px) to get opacity
  let opacity = scrollValue / 300; 
  
  // Cap opacity at 1 so it doesn't break the CSS
  if (opacity > 1) opacity = 1;
  
  header.style.backgroundColor = `rgba(81, 67, 96, ${opacity})`;
};
