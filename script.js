
const images = [
    "images/nurse.jpg",
    "images/astronaut.jpg",
    "images/christmas.jpg",
    "images/flag.jpg",
    "images/man.jpg"
];

const imageOne = document.getElementById("imageOne");
const imageTwo = document.getElementById("imageTwo");
const mainSection = document.querySelector(".main-section");
const dotsContainer = document.getElementById("dots");

let showingFirst = true;

// Paris live clock
function updateParisTime() {
    const time = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Paris",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    }).format(new Date());

    document.getElementById("parisTime").textContent = time;
}

updateParisTime();
setInterval(updateParisTime, 1000);

// Preload images
function preloadImage(path) {
    return new Promise((resolve, reject) => {
        const img = new Image();

        img.onload = () => resolve(path);
        img.onerror = () => reject(path);

        img.src = path;
    });
}

// Create dots
images.forEach((image, index) => {
    const dot = document.createElement("span");

    dot.className = index === 0 ? "dot active" : "dot";

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Start slideshow
async function startSlideshow() {

    const results = await Promise.all(
        images.map(path =>
            preloadImage(path).catch(error => {
                console.error("Image not found:", error);
                return null;
            })
        )
    );

    const availableImages = results.filter(Boolean);

    if (availableImages.length === 0) {
        console.error("No images found!");
        return;
    }

    // Display first nurse image
    imageOne.src = availableImages[0];
    imageOne.classList.add("visible");

    // Display text after first image
    mainSection.classList.add("ready");

    let currentIndex = 0;

    // Change image every 5 seconds
    setInterval(() => {

        currentIndex = (currentIndex + 1) % availableImages.length;

        const nextImage = showingFirst ? imageTwo : imageOne;
        const currentImage = showingFirst ? imageOne : imageTwo;

        nextImage.src = availableImages[currentIndex];

        nextImage.classList.add("visible");
        currentImage.classList.remove("visible");

        showingFirst = !showingFirst;

        // Update dots
        dots.forEach(dot => dot.classList.remove("active"));
        dots[currentIndex].classList.add("active");

    }, 5000);
}

startSlideshow();