/**
 * VJ2
 * Kiki
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */


//done TODO: play sound control
//in progress TODO: add keyboard control, test song + visual flow
//subtask: simple2 for chorus
//TODO: add drums
//TODO: align drum + visual
//TODO: HTML darker bg with song info (to remove white background behind the square)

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

let song = undefined;

const introLyrics = "Why the tragic end? Why the broken soul? Why the tragic end? No one left to hold";
const verseEN = [
    "If you have seen",
    "The flicker of my soul",
    "Then hold me close",
    "If you can tell",
    "This worn and broken shell",
    "Then give me back a dream",
    "I want this heart to lose control"
  ];
const verseCN = ["若你看见过", "我闪烁着的魂魄","请你拥抱我",
    "若你认出我","破旧不堪的躯壳","请赐给我一个梦",
    "我要这颗心继续失控"
  ];

const preChorusCN = ["随我去坠落","去撞向因果","当血流成一条河","我属于我","随我去坠落","去撞向因果","如果你爱我","那就别忘记我的骨骼"];
const preChorusEN = ["Follow me down",
    "Crash into cause and fate",
    "When blood runs like a river",
    "I'm my own",
    "Follow me down",
    "Crash into cause and fate",
    "If you still love me",
    "Then don't forget my bones"]

const chorusCN = ["就别怜悯我",
  "别试着救我",
  "就别拆穿我",
  "请别定义我",
  "那不算什么",
  "你会明白的",
  "别再问我了",
  "那就是我了",
  "就别怜悯我",
  "别试着救我",
  "就别拆穿我",
  "请别定义我",
  "那不算什么",
  "你会明白的",
  "别再问我了",
  "那就是我了"];

  const chorusEN = [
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
  ];
 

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

let isIntro = false;
let isVerse = false;
let isPreChorus = false;
let isChorus = false;

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
    createCanvas(800, 800).parent("stage");
    angleMode(DEGREES)
    initColors();
    //initMaps();
    noCursor();
    //frameRate(5); 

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
    if(isIntro)
    {
        drawIntro()
    }if(isVerse){
        drawVerse();
    }
    if(isPreChorus)
    {
        drawPreChorus();
    }
    if(isChorus)
    {
        wing();
    }
   //drawVerse();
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

let angle = 0;
let strokeAngle = 0;
let layerAngle = 0;
let layerLength = 50;
let preChorusIndex = 0;
// Based on Op Art No.3 by Pippin Barr
function drawPreChorus() {
    push();
    translate(width / 2, height / 2);
    rotate(angle * 2 + 0.05);
    textSize(20);

    let langIndex = 0;
    // farthest distance from the center that can still be on the canvas
    const maxRadius = ((TWO_PI / 0.5) % TWO_PI === 0) ? width / 2 : dist(0, 0, width / 2, height / 2);

    const minLength = maxRadius / 120;   // sets the max layer count to 100
    const layerLength = map(cos(layerAngle), -1, 1, minLength, 15);
    for (let layer = 0; layer < floor(maxRadius / layerLength); layer++) {
        const x = layer * layerLength;
        const y = 0;
        for (let spoke = 0; spoke < 1; spoke++) {
            push();
            const scale = 0.05; 
            const n = noise(layer * scale, layer * scale, tIntro);
            preChorusIndex % 2 === 0? fill(map(n, 0, 1, 100, 360), 50, 100, map(layer, 0, width/layerLength, 0, 1)):fill(360-map(n, 0, 1, 100, 360), 50, 100, map(layer, 0, width/layerLength, 0, 1)) ;
            //text(symbolsToUse[floor(random(symbolsToUse.length))], spoke, spoke);
            //text('/', x - txtGap * spoke, y - txtGap * spoke);
            //text(langIndex === 0? verseEN[verseIndex]:verseCN[verseIndex], x + txtGap * spoke, y + txtGap * spoke);
            text(preChorusCN[preChorusIndex], x + txtGap * spoke, y + txtGap * spoke);
            pop();
            // 200 makes cool spiral, 2 makes cool fan (with spoke = 200)
            rotate(TWO_PI / 0.5);
            langIndex = 1 - langIndex;
        }
    }

    pop();

    angle += 0.001;
    strokeAngle += 0.0001;
    layerAngle += 0.5;
}

let tx = 0;
let ty = 0;
let x = 10;
let y = 200;
let chorusIndex = 0;
let wingTime = 0;

function wing() {
    push();

    //fill(random(360), 100, 100);
    textSize(30);
    //x += noise(tx + 100) * txtGap;
        //y += noise(ty + 100) * txtGap;
        //text('.', x, y);
        x=10;
        y=200;
        const scale = 0.05; 
    for (let i = 0; i < 30; i++) {
        x = x+noise(tx + 0.05) * txtGap;
        const a = wingTime + i * 10;  
        const n = noise(i * scale, i * scale, tx);
            fill(map(n, 0.2, 0.8, 100, 360), 50, 100);
        //y = y+noise(ty + 0.05) * txtGap;
        //text('.', x, y);
        //x+=random(20);
        //y+=random(50);
        // change to tan to see different visuals
        x+= map(sin(a), 1, -1, 1, 60) + n * 50;
        y+= map(cos(a), 1, -1, -30, 30 + n*50);
        text(chorusCN[chorusIndex][i%chorusCN[chorusIndex].length], x, y);
        push();
        textSize(20);
        text(chorusEN[chorusIndex][i%chorusEN[chorusIndex].length], x, y+300);
        pop();
        angle += 10;
    }
    pop();

    wingTime += 100;
    tx += 0.001;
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

let verseIndex = 1;
function drawVerse(){
    push();
    translate(100,200);
    textSize(20);
    for(let i = 0; i < verseIndex && i < verseCN.length; i++)
    {   
        console.log("drawing");
        stroke(color(map(mouseY, 0, height, 0, 360, true), map(mouseX, 0, width, 0, 100, true), 100));
        noFill();
        text(verseCN[i], (i+1)*20,  (i+1)*20);
        text(verseEN[i], (i+1)*40,  (i+1)*40 );

    }
    pop();
}

function reset()
{
    //isIntro = false;
    //tvSignal = false; 
    tvTransparency = 1;
    //isVerse = false;
    //verseIndex = 0;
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
    if(key === 't')
    {
        tvSignal = !tvSignal;
    }
    //play intro text
    if(key === 'i')
    {
        tvTransparency = 0.7;
        introIndex = 1;
        isIntro = !isIntro;
    }
    if(key === 'v')
    {
        reset();
        isVerse = !isVerse;
    }
    if(key === '+')
    {
        if(isVerse && verseIndex < verseCN.length )
        {
            verseIndex++;
        }
        if(isPreChorus && preChorusIndex < preChorusCN.length - 1 )
        {
            preChorusIndex++;
        }
        if(isChorus && chorusIndex < chorusCN.length - 1 )
        {
            chorusIndex++;
        }
    }
    if(key === 'p')
    {
        reset();
        isPreChorus = !isPreChorus;
    }
    if(key === 'c')
    {
        reset();
        isChorus = !isChorus;
    }
}

//To Do: let input decides which ascii letter