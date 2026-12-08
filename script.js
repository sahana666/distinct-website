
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

let showingFirst = true;

function preloadImage(path) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(path);
        img.onerror = () => reject(path);
        img.src = path;
    });
}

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

    // Show the first nurse image
    imageOne.src = availableImages[0];
    imageOne.classList.add("visible");

    // Show text after the first image appears
    mainSection.classList.add("ready");

    let currentIndex = 0;

    // Automatically change images every 5 seconds
    setInterval(() => {
        currentIndex = (currentIndex + 1) % availableImages.length;

        const nextImage = showingFirst ? imageTwo : imageOne;
        const currentImage = showingFirst ? imageOne : imageTwo;

        nextImage.src = availableImages[currentIndex];

        nextImage.classList.add("visible");
        currentImage.classList.remove("visible");

        showingFirst = !showingFirst;

    }, 5000);
}

startSlideshow();
