const expression = document.getElementById("expression");
const result = document.getElementById("result");

const buttons = document.querySelectorAll(".buttons button");

let currentInput = "";
let memory = 0;


buttons.forEach(button => {

    button.addEventListener("click", () => {

        let value = button.innerText;


        if(value === "AC"){

            currentInput = "";
            expression.value = "";
            result.value = "0";

        }


        else if(button.classList.contains("back")){

            currentInput = currentInput.slice(0,-1);
            expression.value = currentInput;

        }


        else if(value === "="){

            calculateResult();

        }


        else{

            currentInput += value;
            expression.value = currentInput;

        }

    });

});


function calculateResult(){

    try{

        let answer = eval(currentInput);


        if(answer === Infinity){

            throw Error();

        }


        result.value = answer;


        saveHistory(
            currentInput + " = " + answer
        );


    }

    catch(error){

        result.value = "Error";

    }

}



document.addEventListener("keydown",(event)=>{

    let key = event.key;


    if(
        (key >= "0" && key <= "9") ||
        key === "." ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "%"
    ){

        currentInput += key;
        expression.value = currentInput;

    }


    else if(key === "Enter"){

        calculateResult();

    }


    else if(key === "Backspace"){

        currentInput = currentInput.slice(0,-1);
        expression.value = currentInput;

    }


    else if(key === "Escape"){

        currentInput = "";
        expression.value = "";
        result.value = "0";

    }


});



document.addEventListener("click",(e)=>{


    if(e.target.innerText === "%"){


        try{

            currentInput = eval(currentInput)/100;
            expression.value = currentInput;

        }

        catch{

            result.value = "Error";

        }

    }


});
const historyList = document.getElementById("historyList");
const historyBtn = document.getElementById("historyBtn");
const historyPanel = document.getElementById("historyPanel");
const clearHistory = document.getElementById("clearHistory");

const themeSelector = document.getElementById("themeSelector");
const themeToggle = document.getElementById("themeToggle");

const dateElement = document.getElementById("date");
const timeElement = document.getElementById("time");

const clickSound = document.getElementById("clickSound");



function saveHistory(item){

    let history =
    JSON.parse(localStorage.getItem("history")) || [];


    history.unshift(item);


    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );


    displayHistory();

}



function displayHistory(){

    let history =
    JSON.parse(localStorage.getItem("history")) || [];


    historyList.innerHTML = "";


    if(history.length === 0){

        historyList.innerHTML =
        "<li class='empty-history'>No History</li>";

        return;

    }


    history.forEach(item=>{

        let li=document.createElement("li");

        li.innerText=item;

        historyList.appendChild(li);

    });

}



historyBtn.addEventListener("click",()=>{

    historyPanel.classList.toggle("active");

});


clearHistory.addEventListener("click",()=>{

    localStorage.removeItem("history");

    displayHistory();

});



displayHistory();




themeSelector.addEventListener("change",()=>{

    document.body.className =
    themeSelector.value;

});



themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

});





function updateDateTime(){

    let now=new Date();


    dateElement.innerText =
    now.toLocaleDateString();


    timeElement.innerText =
    now.toLocaleTimeString();


}


setInterval(updateDateTime,1000);

updateDateTime();






document.querySelectorAll("button")
.forEach(btn=>{


    btn.addEventListener("click",()=>{


        if(clickSound){

            clickSound.currentTime=0;

            clickSound.play();

        }


    });


});





document.querySelectorAll("button")
.forEach(button=>{


button.addEventListener("click",(e)=>{


let ripple=document.createElement("span");


ripple.className="ripple";


let rect =
button.getBoundingClientRect();


ripple.style.left =
e.clientX-rect.left+"px";


ripple.style.top =
e.clientY-rect.top+"px";


button.appendChild(ripple);


setTimeout(()=>{

ripple.remove();

},600);


});


});





let particles =
document.getElementById("particles");


for(let i=0;i<40;i++){


let particle =
document.createElement("div");


particle.className="particle";


let size =
Math.random()*15+5;


particle.style.width=size+"px";

particle.style.height=size+"px";


particle.style.left =
Math.random()*100+"%";


particle.style.animationDuration =
(Math.random()*10+5)+"s";


particle.style.animationDelay =
Math.random()*5+"s";


particles.appendChild(particle);


}





window.addEventListener("load",()=>{


setTimeout(()=>{


document.getElementById("loader")
.classList.add("loader-hide");


},1500);


});
const scientificButtons = document.querySelectorAll(".scientific button");


scientificButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        let value = button.dataset.value;


        if(value === "sqrt("){

            currentInput += "Math.sqrt(";

        }


        else if(value === "square"){

            currentInput =
            `(${currentInput})**2`;

        }


        else if(value === "pi"){

            currentInput += "Math.PI";

        }


        else if(value === "e"){

            currentInput += "Math.E";

        }


        else if(value === "sin("){

            currentInput += "Math.sin(";

        }


        else if(value === "cos("){

            currentInput += "Math.cos(";

        }


        else if(value === "tan("){

            currentInput += "Math.tan(";

        }


        else if(value === "log("){

            currentInput += "Math.log10(";

        }


        else if(value === "ln("){

            currentInput += "Math.log(";

        }


        expression.value = currentInput;


    });


});





const mc =
document.getElementById("mc");

const mr =
document.getElementById("mr");

const mplus =
document.getElementById("mplus");

const mminus =
document.getElementById("mminus");





mplus.addEventListener("click",()=>{


    try{

        memory += Number(result.value);

    }

    catch{

        memory=0;

    }


});





mminus.addEventListener("click",()=>{


    try{

        memory -= Number(result.value);

    }

    catch{

        memory=0;

    }


});





mr.addEventListener("click",()=>{


    currentInput += memory;

    expression.value=currentInput;


});





mc.addEventListener("click",()=>{


    memory=0;


});






function calculateResult(){


    try{


        let answer =
        eval(currentInput);


        if(
        typeof answer === "number" &&
        !isNaN(answer)
        ){


            answer =
            Number(answer.toFixed(10));


        }


        result.value=answer;


        saveHistory(
        currentInput+" = "+answer
        );


    }


    catch{


        result.value="Error";


    }


}