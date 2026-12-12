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

function toggleBackground(){
    var background = document.getElementById("toggleContainer")
    if (background.style.display === "none") { // here I define this none variable for boolean op
        background.style.display = "block";
    } else {
        background.style.display = "none";
    }
}