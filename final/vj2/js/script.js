/**
 * A Rusty Dream - VJ
 * Kiki
 * 
 * A VJ project for song A Rusty Dream
 */


// some ASCII letters for tv signal drawing to use
const symbolsToUse = " \\x._/[]";

// song audio file
let song = undefined;

//==============================Lyrics========================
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
const verseCN = ["若你看见过", "我闪烁着的魂魄", "请你拥抱我",
    "若你认出我", "破旧不堪的躯壳", "请赐给我一个梦",
    "我要这颗心继续失控"
];

const preChorusCN = ["随我去坠落", "去撞向因果", "当血流成一条河", "我属于我", "随我去坠落", "去撞向因果", "如果你爱我", "那就别忘记我的骨骼"];
/*const preChorusEN = ["Follow me down",
    "Crash into cause and fate",
    "When blood runs like a river",
    "I'm my own",
    "Follow me down",
    "Crash into cause and fate",
    "If you still love me",
    "Then don't forget my bones"]*/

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


// control what to be displayed
let tvSignal = true;
let tvTransparency = 1;

let isIntro = false;
let isVerse = false;
let isPreChorus = false;
let isChorus = false;

/**
 * set up
*/
async function setup() {
    // create canvas and append to html element to center it
    createCanvas(800, 800).parent("stage");
    // set angle and color modes
    angleMode(DEGREES)
    colorMode(HSB);
    //no cursor display
    noCursor();
    // load song
    song = await loadSound(`assets/sounds/DOUDOU-A_Rusty_Dream.mp3`);
}

/**
 * controls what elements to be drawn
*/
function draw() {
    background("#000000");
    // booleans are controled by key inputs
    if (tvSignal) {
        drawTvSignal(tvTransparency);
    }
    if (isIntro) {
        drawIntro()
    } if (isVerse) {
        drawVerse();
    }
    if (isPreChorus) {
        drawPreChorus();
    }
    if (isChorus) {
        drawChorus();
    }
}

let angle = 0; // rotation every frame
let layerAngle = 0; // controls the looping with cos
let preChorusIndex = 0;

/**
 * Prechorus visuals
 */
// Based on Op Art No.3 by Pippin Barr
function drawPreChorus() {
    push();
    translate(width / 2, height / 2);
    // rotate whole thing
    rotate(angle * 2 + 0.05);
    textSize(20);

    // farthest distance from the center that can still be on the canvas
    // prevent too much drawing
    const maxRadius = width / 2;

    const minLength = maxRadius / 120;   // sets the max layer count
    const layerLength = map(cos(layerAngle), -1, 1, minLength, 15);
    for (let layer = 0; layer < floor(maxRadius / layerLength); layer++) {
        const x = layer * layerLength;

        // smooth color change
        const scale = 0.05;
        const n = noise(layer * scale, layer * scale, tIntro);
        // switch to next line becomes more obvious with the inversed color mapping
        preChorusIndex % 2 === 0 ? fill(map(n, 0, 1, 100, 360), 50, 100, map(layer, 0, width / layerLength, 0, 1)) : fill(360 - map(n, 0, 1, 100, 360), 50, 100, map(layer, 0, width / layerLength, 0, 1));
        // draw lyrics line
        text(preChorusCN[preChorusIndex], x, 0);

        // rotate every layer about 12.57 deg
        rotate(TWO_PI / 0.5);


    }

    pop();

    // small angle change every frame
    angle += 0.001;
    layerAngle += 0.5;
}

// time var for noise
let tx = 0;

let chorusIndex = 0;
// controls the angle where the sin/cos wave starts
let wingTime = 0;

/**
 * Chorus visuals
 */
function drawChorus() {
    push();

    textSize(30);

    // set initial position so the 1st character does not drift too much
    let x = 10;
    let y = 200;
    const scale = 0.05;
    for (let i = 0; i < 30; i++) {
        // next character at the right of the prev one
        x = x + noise(tx + 0.05) * 10;
        // each character move along the sin/cos wave
        const a = wingTime + i * 10;
        const n = noise(i * scale, i * scale, tx);
        fill(map(n, 0.2, 0.8, 100, 360), 50, 100);
        // n to add some variety
        x += map(sin(a), 1, -1, 1, 60) + n * 50;
        y += map(cos(a), 1, -1, -30, 30 + n * 50);

        // draw lyrics line in CN and EN
        // repeat the line until loop ends
        text(chorusCN[chorusIndex][i % chorusCN[chorusIndex].length], x, y);
        push();
        textSize(20);
        text(chorusEN[chorusIndex][i % chorusEN[chorusIndex].length], x, y + 300);
        pop();
        // does not affect chorus visuals but will make prechorus rotate faster if also on screen
        angle += 10;
    }
    pop();

    // increament angle and time per frame
    wingTime += 100;
    tx += 0.001;
}

// the tv static background
// can also be used to slow down visuals (due to the number of things on screen I assume)
function drawTvSignal(transparency = 1) {
    push();
    // white text
    fill(0, 0, 100, transparency);
    textSize(1)
    // 2D grid with randomly selected ASCII characters every frame
    for (let i = 0; i < width; i += 2) {
        for (let j = 0; j < height; j += 10) {
            text(symbolsToUse[floor(random(symbolsToUse.length))], i + random(-3, 3), j + random(-3, 3));
        }
    }
    pop();
}

// how many letters can the draw function access
let introIndex = 1; 
// time var for noise (intro & prechorus)
let tIntro = 0;

/**
 * Intro visuals
 */
function drawIntro() {
    push();
    // set initial position so the 1st character does not drift too much
    let letterX = 50;
    let letterY = 20;
    for (let i = 0; i < introIndex && i < introLyrics.length; i++) {
        
        // smooth color change
        const scale = 0.05;
        const n = noise(i * scale, i * scale, tIntro);
        fill(map(n, 0.2, 0.8, 100, 360), 50, 100);

        // draw intro lyrics
        textSize(random(10, 20));
        text(introLyrics[i], letterX, letterY);

        // 50/50 chance to go left or right
        letterX = random() < 0.5 ? letterX + n * 50 : letterX - n * 5;
        // 50/50 chance to go lower or stay
        letterY = random() < 0.5 ? letterY + n * 50 : letterY;

        // increment time
        tIntro += 0.001;
    }
    pop();
    // increment how many letters can the draw function access
    introIndex++;
}

// which line to draw
let verseIndex = 1;

/**
 * Verse visuals
 */
function drawVerse() {
    push();
    translate(100, 200);
    textSize(20);
    for (let i = 0; i < verseIndex && i < verseCN.length; i++) {
        //mouse position controls the color of text outline
        stroke(color(map(mouseY, 0, height, 0, 360, true), map(mouseX, 0, width, 0, 100, true), 100));
        noFill();
        // draw CN & EN lyrics line
        // staircase shape
        text(verseCN[i], (i + 1) * 20, (i + 1) * 20);
        text(verseEN[i], (i + 1) * 40, (i + 1) * 40);

    }
    pop();
}

/**
 * resets lyrics to start
 */ 
function reset()
{
    if(!isVerse)
    {
        verseIndex = 1;
    }
    if(!isChorus)
    {
        chorusIndex = 0;
    }
    if(!isPreChorus)
    {
        preChorusIndex = 0;
    }
}

/**
 * Key input reactions
 */
function keyPressed() {
    userStartAudio();
    
    if (key === ' ') {// start playing the song when space pressed
        song.play();
    }
    if (key === 't') { // tv static on/off
        tvSignal = !tvSignal;
    }
    if (key === 'i') { // intro on/off
        tvTransparency = 0.7;
        introIndex = 1;
        isIntro = !isIntro;
    }
    if (key === 'v') { // verse on/off
        isVerse = !isVerse;
    }
    if (key === '+') { // next line
        if (isVerse && verseIndex < verseCN.length) {
            verseIndex++;
        }
        if (isPreChorus && preChorusIndex < preChorusCN.length - 1) {
            preChorusIndex++;
        }
        if (isChorus && chorusIndex < chorusCN.length - 1) {
            chorusIndex++;
        }
    }
    if (key === 'p') { // prechorus on/off
        isPreChorus = !isPreChorus;
    }
    if (key === 'c') { // chorus on/off
        isChorus = !isChorus;
    }
    if (key === 'r') { // reset lyrics that is not on screen
        reset();
    }
}
