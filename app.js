document.addEventListener('DOMContentLoaded', () => {
	const swiper = new Swiper('.mySwiper', {
		slidesPerView: 2,
		slidesPerGroup: 2,
		spaceBetween: 20,
		loop: true,
		grabCursor: true,
		mousewheel: true,
		loopFillGroupWithBlank: true,
		pagination: { el: '.swiper-pagination', clickable: true },
		navigation: {
			nextEl: '.swiper-button-next',
			prevEl: '.swiper-button-prev',
		},
		breakpoints: {
			0: { slidesPerView: 1, slidesPerGroup: 1, loopFillGroupWithBlank: false },
			768: {
				slidesPerView: 2,
				slidesPerGroup: 2,
				loopFillGroupWithBlank: true,
			},
		},
	})
})

const swiper = new Swiper('.instagram-swiper', {
	slidesPerView: 4,
	spaceBetween: 20,
	loop: true,
	grabCursor: true,
	mousewheel: true,
	breakpoints: {
		1024: { slidesPerView: 4 },
		768: { slidesPerView: 3 },
		480: { slidesPerView: 2 },
		0: { slidesPerView: 1 },
	},
})


const menuImg = document.getElementById('menu');
const hamburgerMenu = document.querySelector('.hamburger-menu');
const hamburgerColumnss = document.querySelector('.hamburger-columnss');

const toggleMenu = (menuDiv) => {
    menuDiv.classList.toggle('open');
    menuImg.style.display = menuDiv.classList.contains('open') ? 'none' : 'block';
};

menuImg.addEventListener('click', (e) => {
    e.preventDefault();
    const activeMenu = window.innerWidth <= 962 ? hamburgerColumnss : hamburgerMenu;
    toggleMenu(activeMenu);

    const closeBtn = activeMenu.querySelector('.x');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => toggleMenu(activeMenu), { once: true });
    }
});

// Optional: close menu on resize
window.addEventListener('resize', () => {
    hamburgerColumnss.classList.remove('open');
    menuImg.style.display = 'block';
});
