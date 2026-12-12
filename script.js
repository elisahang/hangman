const animals = ["dog","cat","dolphin","bird","tiger","hyena"];
const fastfood = ["burger","fries","tacos","burritos","sandwich"];
const color = ["purple","black","yellow","brown","orange","white"];
const clothing = ["sweater","pants","scarf","socks","shirt"];
const types = [animals,fastfood,color,clothing];

let turnsLeft = 8;
let guessedlet = [];
let question = 0;

let letters = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];


const keyboard = document.querySelector(".keyboard");
const word = document.querySelector("#word");
const screen = document.querySelector(".screen");
const win = document.querySelector(".win");

//explain the game, game page
const helpgame = document.querySelector("#what");
const game = document.querySelector(".game");
helpgame.addEventListener("click",()=>{
    question = 1;
    game.style.display = "none";
    howto.style.display = "block";
});


//start playing the game
const button = document.querySelector("#start");
const lose = document.querySelector(".lose");
button.addEventListener("click",()=>{
    screen.style.display = "none";
    game.style.display = "block";
    test = 1;
    button.disabled = true;
});

//explains how to play the game, home page
const button2 = document.querySelector("#how");
const howto = document.querySelector(".howto");
button2.addEventListener("click",()=>{
    screen.style.display = "none";
    howto.style.display = "block";

});

//goes back to home page
const buttonx = document.querySelector("#x");
buttonx.addEventListener("click", ()=> {
    if (question === 1){
        howto.style.display = "none";
        game.style.display = "block";
    } else{
        howto.style.display = "none";
        screen.style.display = "block";
    }
});

//play again option when losing
const playagain1 = document.querySelector(".again1");
playagain1.addEventListener("click",()=>{
    location.reload();
});

const playagain2 = document.querySelector(".again2");
playagain2.addEventListener("click",()=>{
    location.reload();
});

const randomtype = Math.floor(Math.random()* types.length);
const randomword = types[randomtype][Math.floor(Math.random()*types[randomtype].length)];

const hint = document.querySelector("#hint");

if (randomtype === 0){
    hint.textContent = "Hint: It is an animal"
} else if (randomtype === 1){
    hint.textContent = "Hint: It is a type of fastfood"
} else if (randomtype === 2){
    hint.textContent = "Hint: It is a color"
} else if (randomtype === 3){
    hint.textContent = "Hint: It is a piece of clothing"
}

//keyboard
for (const letter of letters) {
    const Button = document.createElement("Button");
    const message = document.querySelector("#message");

    Button.textContent = letter;

    Button.addEventListener("click", () => {
        if (randomword.includes(Button.textContent)){
            Button.style.backgroundColor = "yellowgreen";
            message.textContent = "Your guess is correct :)";
            guessedlet.push(letter);
            showWord();
        } else {
            Button.style.backgroundColor = "tomato";
            turnsLeft--;
            message.textContent = "Your guess was incorrect :(";
            drawHangman();
            if (turnsLeft===0){
                game.style.display = "none";
                lose.style.display = "block";
                playagain1.style.display = "block";
            }
        }
    });

    keyboard.append(Button);
}

//line for each letter
function showWord(){
    let number = 0;
    word.textContent = "";
    for (const letter of randomword){
        if (guessedlet.includes(letter)){
            word.textContent += letter + " ";
            number ++ ;
        } else{
            word.textContent += "__ ";
        }
    }
    if (number === randomword.length){
        game.style.display = "none";
        win.style.display = "block";
        playagain2.style.display = "block";
    }
}


showWord()


//canvas
const c = document.getElementById("Canvas");
const ctx = c.getContext("2d");

function drawHangman(){
    if (turnsLeft===7){
        ctx.beginPath();
        ctx.arc(200, 150, 35, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.stroke();
    } else if (turnsLeft === 6){
        ctx.moveTo(200,185);
        ctx.lineTo(200,255); 
        ctx.stroke();   
    } else if(turnsLeft===5){
        ctx.moveTo(200,255);
        ctx.lineTo(235,300); 
        ctx.stroke(); 
    } else if (turnsLeft===4){
        ctx.moveTo(200,255);
        ctx.lineTo(165,300); 
        ctx.stroke(); 
    } else if (turnsLeft===3){
        ctx.moveTo(200,220);
        ctx.lineTo(165,190); 
        ctx.stroke(); 
    } else if (turnsLeft===2){
        ctx.moveTo(200,220);
        ctx.lineTo(235,190); 
        ctx.stroke(); 
    } else if (turnsLeft===1){
        ctx.beginPath();
        ctx.moveTo(180,150);
        ctx.lineTo(190,140);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(180,140);
        ctx.lineTo(190,150);
        ctx.closePath();
        ctx.stroke();
    } else if (turnsLeft===0){
        ctx.beginPath();
        ctx.moveTo(210,140);
        ctx.lineTo(220,150);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(220,140);
        ctx.lineTo(210,150);
        ctx.closePath();
        ctx.stroke();

    }
}

ctx.beginPath();
ctx.moveTo(70,350);
ctx.lineTo(280,350);

ctx.moveTo(100,350);
ctx.lineTo(100,80);

ctx.moveTo(100,80);
ctx.lineTo(200,80);

ctx.moveTo(200,80);
ctx.lineTo(200,115);

ctx.stroke();

