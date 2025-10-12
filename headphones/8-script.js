
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    console.log('Hamburger clicked');
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('show');
});
