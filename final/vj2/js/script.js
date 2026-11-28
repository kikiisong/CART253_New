/**
 * VJ2
 * Kiki
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */


//TODO: play sound control
//TODO: add keyboard control, test song + visual flow
//TODO: add drums
//TODO: align drum + visual
"use strict";

const symbolsToUse = " \\x._/[]";
const symbolsPool = " !\"#$%&'()*+,-./0123456789:;<=>?";
const colorControl = {};

const txtSize = 10;
const txtGap = 10;
let asciiMap = undefined;
let colorMap = undefined;
let cols, rows;
let length;

let angle = 0;
let strokeAngle = 0;
let layerAngle = 0;
let layerLength = 50;

let song = undefined;

const introLyrics = "Why the tragic end? Why the broken soul? Why the tragic end? No one left to hold";


const lyrics = [
  [
    "Why the tragic end?",
    "Why the broken soul?",
    "Why the tragic end?",
    "No one left to hold"
  ],
  [
    "If you have seen",
    "The flicker of my soul",
    "Then hold me close",
    "If you can tell",
    "This worn and broken shell",
    "Then give me back a dream",
    "I want this heart to lose control"
  ],
  [
    "Follow me down",
    "Crash into cause and fate",
    "When blood runs like a river",
    "I'm my own",
    "Follow me down",
    "Crash into cause and fate",
    "If you still love me",
    "Then don't forget my bones"
  ],
  [
    "Don't you pity me",
    "Don't try to save me",
    "Don't expose me",
    "Don't define me",
    "That means nothing",
    "You'll understand",
    "Don't ask me anymore",
    "That's just who I am",
    "Don't you pity me",
    "Don't try to save me",
    "Don't expose me",
    "Don't define me",
    "That means nothing",
    "You'll understand",
    "Don't ask me anymore",
    "That's just who I am"
  ]
]

// control what to be displayed
let tvSignal = true;
let tvTransparency = 1;

let intro = false;

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
    createCanvas(800, 800);
    angleMode(DEGREES)
    initColors();
    //initMaps();
    noCursor();
    frameRate(5); 

    song = await loadSound(`assets/sounds/DOUDOU-A_Rusty_Dream.mp3`);
}

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background("#000000");
    if(tvSignal)
    {
        drawTvSignal(tvTransparency);
    }
    if(intro)
    {
        drawIntro()
    }
    //simple();
    //simple2();
    //drawLetters();
}

function initColors() {
    colorMode(HSB);
    colorControl.blank = color(0, 0, 100);
}

function initMaps() {
    cols = ceil(width / txtGap);
    rows = ceil(height / txtGap);

    asciiMap = [];
    colorMap = [];
    for (let i = 0; i < cols; i++) {
        asciiMap[i] = [];
        colorMap[i] = [];
        for (let j = 0; j < rows; j++) {
            asciiMap[i][j] = symbolsToUse[floor(random(symbolsToUse.length))];
            colorMap[i][j] = colorControl.blank;
        }
    }
}

// draw letters based on maps
function drawLetters() {
    push();
    textSize(txtSize);
    for (let i = 0; i < asciiMap.length; i++) {
        for (let j = 0; j < asciiMap[i].length; j++) {
            fill(colorMap[i][j]);
            text(asciiMap[i][j], i * txtGap, j * txtGap);
        }
    }
    pop();
}

// Based on Op Art No.3 by Pippin
function simple() {
    push();
    translate(width / 2, height / 2);
    textSize(20);

    layerLength = map(cos(layerAngle), -1, 1, 1, 50);
    for (let layer = 0; layer < width / layerLength; layer++) {
        const x = layer * layerLength;
        const y = 0;
        for (let spoke = 0; spoke < 1; spoke++) {
            push();
            //stroke(map(spoke, 0, 200, 0, 100))
            //strokeWeight(map(sin(strokeAngle), -1, 1, 0.5, 5));
            //line(x, y, x + layerLength, y);
            fill(random(360), 100, 100);
            //text(symbolsToUse[floor(random(symbolsToUse.length))], spoke, spoke);
            //text('/', x - txtGap * spoke, y - txtGap * spoke);
            text('.', x + txtGap * spoke, y + txtGap * spoke);
            pop();
            // 200 makes cool spiral, 2 makes cool fan
            rotate(TWO_PI / 2);
        }
    }
    rotate(angle * 2 + 0.05);

    pop();

    angle += 0.001;
    strokeAngle += 0.0001;
    layerAngle += 0.5;
}

let tx = 0;
let ty = 0;
let x = 0;
let y = 0;

function simple2() {
    push();

    fill(random(360), 100, 100);
    textSize(30);
    //x += noise(tx + 100) * txtGap;
        //y += noise(ty + 100) * txtGap;
        //text('.', x, y);
        x=10;
        y=200;
    for (let i = 0; i < 50; i++) {
        x = x+noise(tx + 0.05) * txtGap;
        //y = y+noise(ty + 0.05) * txtGap;
        //text('.', x, y);
        //x+=random(20);
        //y+=random(50);
        // change to tan to see different visuals
        x+= map(sin(angle), 1, -1, 1, 60);
        y+= map(cos(angle), 1, -1, -30, 30);
        text('/', x, y)
        angle += 10;
    }
    pop();

    tx += 0.01;
    ty += 0.01;
}

function drawTvSignal(transparency = 1)
{
    push();
    fill(0, 0, 100, transparency);
    textSize(1)
    for (let i = 0; i < width; i+=2){
        for (let j = 0; j<height; j+= 10)
        {
            text(symbolsToUse[floor(random(symbolsToUse.length))], i+random(-3,3), j+random(-3,3));
        }
    }
    pop();
}

let introIndex = 1;
let tIntro = 0;
function drawIntro()
{
    push();
    let letterX = 50;
    let letterY = 20;
    for(let i = 0; i < introIndex && i < introLyrics.length; i++)
    {
        const scale = 0.05; 
        const n = noise(i * scale, i * scale, tIntro);
        fill(map(n, 0.2, 0.8, 100, 360), 50, 100);
        textSize(random(10, 20));
        text(introLyrics[i], letterX,  letterY);
        
        letterX = random() < 0.5 ? letterX+n*50 : letterX-n*5 ;
        letterY = random() < 0.5 ? letterY+n*50: letterY ;

        tIntro += 0.001;
    }
    pop();
    introIndex++;
}

/**
 * Key input reactions
 */
function keyPressed() {
    userStartAudio();
    // start playing the song when space pressed
    if(key === ' ')
    {
        song.play();
    }
    //play intro text
    if(key === 'i')
    {
        tvTransparency = 0.7;
        intro = true;
    }
}

//To Do: let input decides which ascii letter