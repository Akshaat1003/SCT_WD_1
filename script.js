const avatarBtn = document.getElementById('avatarBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

avatarBtn.addEventListener('click', () => {
    dropdownMenu.classList.toggle('show');

});

window.addEventListener('click', (e) => {
    if (!avatarBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.remove('show');
    }
});