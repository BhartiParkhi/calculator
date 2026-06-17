let display = document.getElementById("display");


// show input

function appendValue(value){

    display.value += value;

}


// clear screen

function clearDisplay(){

    display.value = "";

}


// delete last character

function deleteLast(){

    display.value =
    display.value.slice(0,-1);

}


// calculate result

function calculate(){

    try{

        display.value =
        eval(display.value);

    }

    catch{

        display.value="Error";

    }

}



// keyboard support

document.addEventListener("keydown",function(event){


    let key = event.key;


    if(
        key >=0 && key <=9 ||
        key=="+" ||
        key=="-" ||
        key=="*" ||
        key=="/" ||
        key=="."
    ){

        appendValue(key);

    }


    else if(key=="Enter"){

        calculate();

    }


    else if(key=="Backspace"){

        deleteLast();

    }


    else if(key=="Escape"){

        clearDisplay();

    }


});