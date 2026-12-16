const previousBtn = document.getElementById("previous-btn");
const nextBtn = document.getElementById("next-btn");
let imageIndex = 1;

// using boolean ops, change background calling index integers
function changeBackground(index) {
    if (index === 1) {
        document.body.style.backgroundImage = "url('attachments/artwork.jpg')";
    }else if (index === 2) {
        document.body.style.backgroundImage = "url('attachments/station.JPG')";
    }else {
        document.body.style.backgroundImage = "url('attachments/marshland.PNG')";  
    }
}

// previous and next buttons

function handlePrevious() {
    imageIndex--;

    if(imageIndex === 0){
        imageIndex = 3;
    }
    changeBackground(imageIndex);
}

function handleNext() {
    imageIndex++;

    if(imageIndex === 4){
        imageIndex = 1;
    }

    changeBackground(imageIndex);
}

if (previousBtn && nextBtn ) {
previousBtn.addEventListener("click", handlePrevious);
nextBtn.addEventListener("click", handleNext);
}

// show/hide container
function hideContainer(){
    const background = document.getElementById("hideContainer")
    if (background.style.display === "none") { // here I define this none variable for boolean op
        background.style.display = "block";
    } else {
        background.style.display = "none";
    }
}

// color scheme adjustment button
function darkMode() {
    const element = document.querySelector(".container");
    element.classList.toggle("dark-mode");
}

const modal = document.getElementById("myModal");
const span = document.getElementsByClassName("close")[0];

// click on x
span.onclick = function() {
    modal.style.display = "none";
}

const modalImg = document.getElementById("modalImage")
const caption = document.getElementById("caption")

document.addEventListener("click", (event) => {
    if (event.target.classList.contains("gallery-img")) {
        modal.style.display = "block";
        modalImg.src = event.target.src;
        modalImg.alt = event.target.alt;
        caption.textContent = event.target.alt;
    }else if (event.target == modal) {
        modal.style.display = "none";
    }
})