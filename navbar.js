const navbarToggle = document.querySelector('.navbar-Toggle');
const navbarmenu = document.querySelector('.navbar-menu');
navbarToggle.addEventListener('click',() => {
    navbarToggle.classList.toggle('active');
    navbarmenu.classList.toggle('active');
});