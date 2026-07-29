//==========================
// BATTERY FINDER
//==========================

const findBtn = document.getElementById("findBattery");

if (findBtn) {

findBtn.addEventListener("click", function () {

const type = document.getElementById("vehicleType").value;
const brand = document.getElementById("brandName").value;
const model = document.getElementById("vehicleModel").value;

const result = document.getElementById("batteryResult");

if (type === "" || brand === "" || model === "") {

result.innerHTML = "⚠️ Please select all options.";

return;

}

let battery = "";

switch(model){

case "Hero Splendor":
battery = "Exide XLTZ5, Amaron Pro Rider";
break;

case "Honda Shine":
battery = "Exide XLTZ7, Amaron GO";
break;

case "Activa":
battery = "Exide XLTZ4";
break;

case "Swift":
battery = "Exide Mileage";
break;

case "WagonR":
battery = "Amaron FLO";
break;

case "Bolero":
battery = "Exide Matrix";
break;

case "150Ah Inverter":
battery = "Luminous RC18000";
break;

case "200Ah Inverter":
battery = "Microtek Tubular";
break;

default:
battery = "Please Contact Us";
}

result.innerHTML =
"<h3>Recommended Battery</h3>" +
"<p>" + battery + "</p>";

});

}

//==========================
// GALLERY LIGHTBOX
//==========================

const galleryImages = document.querySelectorAll(".gallery-item img");

if (galleryImages.length > 0) {

const lightbox = document.createElement("div");

lightbox.id = "lightbox";

lightbox.innerHTML = `
<span id="closeLightbox">&times;</span>
<img id="lightboxImg">
`;

document.body.appendChild(lightbox);

const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.getElementById("closeLightbox");

galleryImages.forEach(img => {

img.addEventListener("click", () => {

lightbox.style.display = "flex";

lightboxImg.src = img.src;

});

});

closeBtn.addEventListener("click", () => {

lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

if (e.target === lightbox) {

lightbox.style.display = "none";

}

});

}
//==========================
// CUSTOMER REVIEW SLIDER
//==========================

const reviews = document.querySelectorAll(".review-card");

if (reviews.length > 0) {

let currentReview = 0;

setInterval(() => {

reviews[currentReview].classList.remove("active");

currentReview++;

if (currentReview >= reviews.length) {

currentReview = 0;

}

reviews[currentReview].classList.add("active");

}, 4000);

}
//==========================
// SCROLL ANIMATION
//==========================

const fadeElements = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fade-up");
entry.target.classList.add("show");

}

});

});

fadeElements.forEach(section=>{

section.classList.add("fade-up");
observer.observe(section);

});
//==========================
// LOADING SCREEN
//==========================

window.addEventListener("load", function () {

const loader = document.getElementById("loader");

setTimeout(function () {

loader.classList.add("hide");

}, 1200);

});
