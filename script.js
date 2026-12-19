const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const galleryImages = document.querySelectorAll(".gallery-grid img");
const btnPrev = document.getElementById("lightbox-prev");
const btnNext = document.getElementById("lightbox-next");
const imgCounter = document.getElementById("lightbox-counter");

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;
let currentIndex = 0;

window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

const flakes = [];
for(let i = 0; i < 80; i++){
    flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.5,
        s: Math.random() * 0.6 + 0.2,
        a: Math.random() * 0.5 + 0.2
    });
}

galleryImages.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        lightboxImg.src = galleryImages[currentIndex].src
        lightbox.classList.add("active");
        imgCounter.textContent = (currentIndex + 1) + "/" + galleryImages.length;
    });
});

lightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
})

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        lightbox.classList.remove("active");
    }
})

document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;

    if (e.key === "ArrowLeft"){
       currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
       lightboxImg.src = galleryImages[currentIndex].src;
        imgCounter.textContent = (currentIndex + 1) + "/" + galleryImages.length;
   }
   if (e.key === "ArrowRight"){
       currentIndex = (currentIndex + 1) % galleryImages.length;
       lightboxImg.src = galleryImages[currentIndex].src;
       imgCounter.textContent = (currentIndex + 1) + "/" + galleryImages.length;
   }
});

btnPrev.addEventListener("click", (e) => {
    e.stopPropagation()
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentIndex].src;
    imgCounter.textContent = (currentIndex + 1) + "/" + galleryImages.length;
});

btnNext.addEventListener("click", (e) => {
    e.stopPropagation()
    currentIndex = (currentIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentIndex].src;
    imgCounter.textContent = (currentIndex + 1) + "/" + galleryImages.length;
});

function draw(){
    ctx.clearRect(0, 0, width, height);

    for(const f of flakes){
        ctx.fillStyle = `rgba(226, 232, 240, ${f.a})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        
        f.y += f.s;
        if (f.y > height){
            f.y = -5;
            f.x = Math.random() * width;
        }
    }
    requestAnimationFrame(draw);
}
draw();