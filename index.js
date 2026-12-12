let isFirstImage = true;

function FirstImage(){
    let myImage = document.querySelector('#myImage');
    if (isFirstImage) { 
        myImage.src = "attachments/airplane.png";
    }
    else {
        myImage.src = "attachments/airplane2.jpg";
    }   

    isFirstImage = !isFirstImage;
}

document.getElementById("backHome").onclick = function (){
    location.href = "index.html";
};

function hideContainer(){
    const background = document.getElementById("hideContainer")
    if (background.style.display === "none") { // here I define this none variable for boolean op
        background.style.display = "block";
    } else {
        background.style.display = "none";
    }
}

const imageElement = document.querySelector("body"); // this taken from an id body, i dont have one, it's in the css url('link.png')
const previousBtn = document.getElementById("prevbtn");
const nextBtn = document.getElementById("nextbtn");
let imageIndex = 1;

// using boolean ops
function changeBackground(index) {
    if (index === 1) {
        imageElement.style.backgroundImage = "url('attachments/artwork.jpg')";
    }else if (index === 2) {
        imageElement.style.backgroundImage = "url('attachments/station.JPG')";
    }else {
        imageElement.style.backgroundImage = "url('attachments/marshland.PNG')";  
    }
}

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

previousBtn.addEventListener("click", handlePrevious);
nextBtn.addEventListener("click", handleNext);