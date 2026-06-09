const display = document.getElementById("display");
const history = document.getElementById("history");

function append(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{
        let expression = display.value.replace('%','/100');

        let result = eval(expression);

        history.textContent =
            display.value + " = " + result;

        display.value = result;

    }catch{
        display.value = "Error";
    }
}

function square(){
    try{
        display.value =
        Math.pow(Number(display.value),2);
    }catch{
        display.value="Error";
    }
}

function sqrtValue(){
    try{
        display.value =
        Math.sqrt(Number(display.value));
    }catch{
        display.value="Error";
    }
}

document.addEventListener("keydown",(e)=>{

    if(!isNaN(e.key) ||
       ['+','-','*','/','.'].includes(e.key)){
        append(e.key);
    }

    if(e.key==="Enter"){
        calculate();
    }

    if(e.key==="Backspace"){
        deleteLast();
    }

    if(e.key==="Escape"){
        clearDisplay();
    }
});

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

themeBtn.textContent =
document.body.classList.contains("dark")
? "☀️"
: "🌙";

});