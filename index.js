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

// if statement to wrap the button in a specific id
const backHomeBtn = document.getElementById("backHome");
if (backHomeBtn) {
    backhomeBtn.onclick = function () {
    location.href = "index.html";
    };
};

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

// issue to debug: pressing prev/next buttons causes
//  the background image to default to else statement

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

previousBtn.addEventListener("click", handlePrevious);
nextBtn.addEventListener("click", handleNext);

function hideContainer(){
    const background = document.getElementById("hideContainer")
    if (background.style.display === "none") { // here I define this none variable for boolean op
        background.style.display = "block";
    } else {
        background.style.display = "none";
    }
}