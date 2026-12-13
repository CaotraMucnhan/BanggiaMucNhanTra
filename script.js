const images = [
  "images/01.png","images/02.png","images/03.png","images/04.png",
  "images/05.png","images/06.png","images/07.png","images/08.png",
  "images/09.png","images/10.png","images/11.png","images/12.png",
  "images/13.png","images/14.png"
];

let currentIndex = 0;

const priceImage = document.getElementById("priceImage");
const fullImage = document.getElementById("fullImage");
const currentPage = document.getElementById("currentPage");
const totalPage = document.getElementById("totalPage");
const dots = document.getElementById("dots");
const empty = document.querySelector(".empty");
const fullscreen = document.getElementById("fullscreen");

totalPage.textContent = images.length;

function makeDots() {
  dots.innerHTML = "";
  images.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "dot";
    dot.addEventListener("click", () => showImage(i));
    dots.appendChild(dot);
  });
}

function showImage(index) {
  if (index < 0) index = images.length - 1;
  if (index >= images.length) index = 0;

  currentIndex = index;
  priceImage.src = images[currentIndex];
  priceImage.alt = `Bảng giá ${currentIndex + 1}`;
  priceImage.classList.add("show");

  empty.style.display = "none";
  currentPage.textContent = currentIndex + 1;

  [...dots.children].forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

function next() {
  showImage(currentIndex + 1);
}

function prev() {
  showImage(currentIndex - 1);
}

document.getElementById("nextBtn").addEventListener("click", next);
document.getElementById("prevBtn").addEventListener("click", prev);

function openFull() {
  fullImage.src = images[currentIndex];
  fullImage.alt = `Bảng giá ${currentIndex + 1}`;
  fullscreen.classList.add("active");
  document.body.style.overflow = "hidden";
}

priceImage.addEventListener("click", openFull);

document.getElementById("closeBtn").addEventListener("click", () => {
  fullscreen.classList.remove("active");
  document.body.style.overflow = "";
});

document.getElementById("fullNext").addEventListener("click", () => {
  next();
  fullImage.src = images[currentIndex];
});

document.getElementById("fullPrev").addEventListener("click", () => {
  prev();
  fullImage.src = images[currentIndex];
});

fullscreen.addEventListener("click", (e) => {
  if (e.target === fullscreen) {
    document.getElementById("closeBtn").click();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    next();
    if (fullscreen.classList.contains("active")) {
      fullImage.src = images[currentIndex];
    }
  }

  if (e.key === "ArrowLeft") {
    prev();
    if (fullscreen.classList.contains("active")) {
      fullImage.src = images[currentIndex];
    }
  }

  if (e.key === "Escape") {
    document.getElementById("closeBtn").click();
  }
});

let touchStartX = 0;

const imageContainer = document.getElementById("imageContainer");

imageContainer.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

imageContainer.addEventListener("touchend", (e) => {
  const touchEndX = e.changedTouches[0].screenX;
  const distance = touchEndX - touchStartX;

  if (distance < -50) next();
  if (distance > 50) prev();
}, { passive: true });

makeDots();
showImage(0);
