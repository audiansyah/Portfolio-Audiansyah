// Set body padding based on navbar height
function setBodyPadding() {
	const navbar = document.getElementById('navbar');
	const navbarHeight = navbar.offsetHeight;
	document.body.style.paddingTop = `${navbarHeight}px`;

	// Adjust hero margin-top
	const hero = document.querySelector('.hero');
	hero.style.marginTop = `-${navbarHeight}px`;
}

// Call on load and resize
window.addEventListener('load', setBodyPadding);
window.addEventListener('resize', setBodyPadding);

// Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
	navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach((link) => {
	link.addEventListener('click', () => {
		navLinks.classList.remove('active');
	});
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
	const navbar = document.getElementById('navbar');
	if (window.scrollY > 50) {
		navbar.style.padding = '1rem 5%';
		navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
	} else {
		navbar.style.padding = '1.5rem 5%';
		navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.8)';
	}

	// Recalculate body padding when navbar size changes
	setBodyPadding();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
	anchor.addEventListener('click', function (e) {
		e.preventDefault();
		const targetId = this.getAttribute('href');
		const targetSection = document.querySelector(targetId);

		// Calculate offset considering the fixed navbar
		const navbarHeight = document.getElementById('navbar').offsetHeight;
		const targetPosition = targetSection.offsetTop - navbarHeight;

		window.scrollTo({
			top: targetPosition,
			behavior: 'smooth',
		});
	});
});

// Particles Background
const particlesContainer = document.getElementById('particles');
const particlesCount = 30;

for (let i = 0; i < particlesCount; i++) {
	const particle = document.createElement('div');
	particle.classList.add('particle');

	// Random size
	const size = Math.random() * 5 + 2;
	particle.style.width = `${size}px`;
	particle.style.height = `${size}px`;

	// Random position
	particle.style.left = `${Math.random() * 100}%`;
	particle.style.top = `${Math.random() * 100}%`;

	// Random animation duration
	const duration = Math.random() * 20 + 10;
	particle.style.animationDuration = `${duration}s`;

	// Random delay
	particle.style.animationDelay = `${Math.random() * 5}s`;

	particlesContainer.appendChild(particle);
}

// Form submission
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function (e) {
	e.preventDefault();

	// Get form values
	const name = document.getElementById('name').value;
	const email = document.getElementById('email').value;
	const subject = document.getElementById('subject').value;
	const message = document.getElementById('message').value;

	// Here you would normally send the form data to a server
	// For this example, we'll just show a success message
	alert(`Thank you ${name}! Your message has been sent.`);

	// Reset form
	contactForm.reset();
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
	const sections = document.querySelectorAll('section');
	const navItems = document.querySelectorAll('.nav-links a');

	let current = '';

	sections.forEach((section) => {
		const sectionTop = section.offsetTop;
		const sectionHeight = section.clientHeight;
		const navbarHeight = document.getElementById('navbar').offsetHeight;

		if (scrollY >= sectionTop - navbarHeight - 100) {
			current = section.getAttribute('id');
		}
	});

	navItems.forEach((item) => {
		item.classList.remove('active');
		if (item.getAttribute('href').slice(1) === current) {
			item.classList.add('active');
		}
	});
});
