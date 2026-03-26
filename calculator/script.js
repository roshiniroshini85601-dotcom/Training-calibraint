
let toggleBtn = document.getElementById("toggleBtn");
let secondBox = document.querySelector(".second");
toggleBtn.addEventListener("click", function () {

    if (secondBox.style.display === "none" || secondBox.style.display === "") {
        secondBox.style.display = "block";
    } else {
        secondBox.style.display = "none";
    }
});

let display=document.getElementById("display");

display.addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9+\-*/%().]/g, "");
});

function append(input){
     display.value+=input;
}
function clearDisplay(){
    display.value="";
}
function result(){
    try{
    display.value=eval(display.value);
    }
    catch{
        display.value="Error";
    }
}
function clearLast(){
    display.value=display.value.slice(0,-1);
}
function changesign(){
        display.value=-display.value;
}
display.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        result();
    }
});
