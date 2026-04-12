const modal = document.getElementById("glassModal");
const modalBody = document.getElementById("modalBody");

function openModal(text) {
    modalBody.innerHTML = `<p style="color: white;">${text}</p>`;
    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
}

// Close modal if user clicks anywhere outside the glass card
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

document.addEventListener('mousemove', (e) => {
    const img = document.createElement('img');
    
    // 1. RELATIVE PATH (Adjust this to your folder structure)
    img.src = '../assets/star.png'; 
    img.alt = ''; // Hides the broken image "outline" in some browsers
    img.className = 'cursor-image';
    
    // 2. CSS STYLING
    img.style.position = 'fixed'; // Must be fixed or absolute
    img.style.left = e.clientX + 'px';
    img.style.top = e.clientY + 'px';
    img.style.pointerEvents = 'none'; // Essential so you can still click things
    img.style.transform = 'translate(-50%, -50%)'; // Centers star on cursor
    
    document.body.appendChild(img);
    
    setTimeout(() => {
        img.remove();
    }, 500); 
});

document.addEventListener('scroll', () => {
  const movingImage = document.getElementById('movingImage');
  if (!movingImage) return; // Safety: don't throw if element is missing

  // Get the current vertical scroll position
  const scrollPosition = window.scrollY;

  // Update the image's position based on scroll
  // Move the image diagonally (left and slightly down) as the user scrolls
  const speedX = 1.5; // horizontal pixels per vertical pixel scrolled
  const speedY = 0.2; // vertical pixels per vertical pixel scrolled (small angle)
  movingImage.style.transform = `translateX(${ -scrollPosition * speedX }px) translateY(${ scrollPosition * speedY }px)`; // tweak speeds to taste
});

// Star Wars style crawl: move the `.crawl-content` as the user scrolls
document.addEventListener('scroll', () => {
  const crawl = document.getElementById('starwarsCrawl');
  if (!crawl) return;

  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const progress = Math.min(scrollTop / (docHeight || 1), 1);

  // distance the crawl should travel upward (px)
  const maxTranslate = 1000; // increased so crawl has more room to travel on taller container

  // Translate upward based on progress
  const translateY = -progress * maxTranslate;

  // Reverse direction: decrease tilt and shrink as user scrolls down
  const baseRotate = 35;
  const rotateX = Math.max(baseRotate - progress * 12, 0);

  // Start larger and shrink as the user scrolls (reverse of previous behavior)
  const initialScale = 1.25; // starting scale (larger)
  const minScale = 0.5; // how small it becomes at the end
  const scale = Math.max(initialScale - progress * (initialScale - minScale), minScale);

  // Fade slightly as it goes away
  const opacity = Math.max(1 - progress * 1.1, 0);

  // keep horizontal centering (translateX(-50%)) while moving vertically, rotating and scaling
  crawl.style.transform = `translateX(-50%) translateY(${translateY}px) rotateX(${rotateX}deg) scale(${scale})`;
  crawl.style.opacity = opacity;
});

const teamMembers = [
	{ name: "WaveY Discord Trivia Bot", role: "Javascript" },
	{ name: "Library Organization System", role: "Java" },
	{ name: "Food Ordering App", role: "Swift" },
	{ name: "Mancala Console Game", role: "Python" },
	{ name: "Hot Potato Game", role: "C++" },
	{ name: "Rock Paper Scissors", role: "Python" }
];

const cards = document.querySelectorAll(".card");
const dots = document.querySelectorAll(".dot");
const memberName = document.querySelector(".member-name");
const memberRole = document.querySelector(".member-role");
const upArrows = document.querySelectorAll(".nav-arrow.up");
const downArrows = document.querySelectorAll(".nav-arrow.down");
let currentIndex = 0;
let isAnimating = false;

function updateCarousel(newIndex) {
	if (isAnimating) return;
	isAnimating = true;

	currentIndex = (newIndex + cards.length) % cards.length;

	cards.forEach((card, i) => {
		const offset = (i - currentIndex + cards.length) % cards.length;

		card.classList.remove(
			"center",
			"up-1",
			"up-2",
			"down-1",
			"down-2",
			"hidden"
		);

		if (offset === 0) {
			card.classList.add("center");
		} else if (offset === 1) {
			card.classList.add("down-1");
		} else if (offset === 2) {
			card.classList.add("down-2");
		} else if (offset === cards.length - 1) {
			card.classList.add("up-1");
		} else if (offset === cards.length - 2) {
			card.classList.add("up-2");
		} else {
			card.classList.add("hidden");
		}
	});

	dots.forEach((dot, i) => {
		dot.classList.toggle("active", i === currentIndex);
	});

	memberName.style.opacity = "0";
	memberRole.style.opacity = "0";

	setTimeout(() => {
		memberName.textContent = teamMembers[currentIndex].name;
		memberRole.textContent = teamMembers[currentIndex].role;
		memberName.style.opacity = "1";
		memberRole.style.opacity = "1";
	}, 300);

	setTimeout(() => {
		isAnimating = false;
	}, 800);
}

upArrows.forEach(arrow => {
	arrow.addEventListener("click", () => {
		updateCarousel(currentIndex - 1);
	});
});

downArrows.forEach(arrow => {
	arrow.addEventListener("click", () => {
		updateCarousel(currentIndex + 1);
	});
});

dots.forEach((dot, i) => {
	dot.addEventListener("click", () => {
		updateCarousel(i);
	});
});

cards.forEach((card, i) => {
	card.addEventListener("click", () => {
		updateCarousel(i);
	});
});

document.addEventListener("keydown", (e) => {
	if (e.key === "ArrowUp") {
		updateCarousel(currentIndex - 1);
	} else if (e.key === "ArrowDown") {
		updateCarousel(currentIndex + 1);
	}
});

let touchStartX = 0;
let touchEndX = 0;
let scrollTimeout;
let isScrolling = false;

// Scroll event listener
//if u wnat u can timer to disappear that bottom right scroll button - by gopi
	
	

// Add scroll indicator
function createScrollIndicator() {
	const indicator = document.createElement('div');
	indicator.className = 'scroll-indicator';
	indicator.innerHTML = 'scroll';
	document.body.appendChild(indicator);
}

// Initialize scroll indicator
createScrollIndicator();

document.addEventListener("touchstart", (e) => {
	touchStartX = e.changedTouches[0].screenY;
});

document.addEventListener("touchend", (e) => {
	touchEndX = e.changedTouches[0].screenY;
	handleSwipe();
});

function handleSwipe() {
	const swipeThreshold = 50;
	const diff = touchStartX - touchEndX;

	if (Math.abs(diff) > swipeThreshold) {
		if (diff > 0) {
			updateCarousel(currentIndex + 1);
		} else {
			updateCarousel(currentIndex - 1);
		}
	}
}

updateCarousel(0);
