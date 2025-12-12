
const arrowImages = [
    "assets/fragrance1.png",
    "assets/fragrance2.png",
    "assets/fragrance3.png"
];


const thumbImages = [
    "assets/pexels1.png",
    "assets/pexels2.png",
    "assets/pexels3.png",
    "assets/pexels4.png"
];

let currentArrow = 0;
let currentThumb = 0;

function updateArrowGallery() {
    document.getElementById("mainImg").src = arrowImages[currentArrow];
    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === currentArrow);
    });
}

function updateThumbGallery() {
    document.getElementById("mainImg").src = thumbImages[currentThumb];
    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === currentThumb);
    });
}


function nextImage() {
    currentArrow = (currentArrow + 1) % arrowImages.length;
    updateArrowGallery();
}

function prevImage() {
    currentArrow = (currentArrow - 1 + arrowImages.length) % arrowImages.length;
    updateArrowGallery();
}


function showArrowImage(index) {
    currentArrow = index;
    updateArrowGallery();
}


function thumbClick(index) {
    currentThumb = index;
    updateThumbGallery();
}



function updateCartLink(radio) {
    const link = radio.value;  // this can be a URL or dummy link
    document.getElementById("addToCartBtn").href = link;
}


document.addEventListener("DOMContentLoaded", () => {
    const firstRadio = document.querySelector('.includedone input[type="radio"]');
    firstRadio.checked = true;
    updateCartLink(firstRadio);
});



// Step 1: Show the hidden section
document.getElementById("showOptionsBtn").addEventListener("click", function () {
    document.getElementById("optionsSection").style.display = "block";
    this.style.display = "none"; // hide the first button
});


// Step 2: Function to update final link
function getFinalLink() {
    const fragrance = document.querySelector('input[name="fragrance"]:checked').value;
    const purchase = document.querySelector('input[name="purchase"]:checked').value;
    return `https://dummy.com/cart/${fragrance}-${purchase}`;
}


// Step 3: When Confirm Add to Cart is clicked
document.getElementById("finalAddCart").addEventListener("click", function () {
    const finalLink = getFinalLink();
    window.location.href = finalLink;
});


// Step 4: Update link on radio change (optional but smart)
document.querySelectorAll('input[type="radio"]').forEach(r => {
    r.addEventListener("change", getFinalLink);
});


const statPercents = document.querySelectorAll(".stat-percent");
let started = false;  

function startCount() {
    statPercents.forEach(stat => {
        let target = +stat.getAttribute("data-target");
        let count = 0;

        let interval = setInterval(() => {
            if (count < target) {
                count++;
                stat.textContent = count + "%";
            } else {
                clearInterval(interval);
            }
        }, 20); 
    });
}


window.addEventListener("scroll", () => {
    let section = document.querySelector(".stats-section");
    let sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100 && !started) {
        startCount();
        started = true;
    }
});

const shopList = document.getElementById('shopList');

    shopList.addEventListener('change', function () {
        const url = this.value;
        if (url) {
            window.location.href = url;
        }
    });

