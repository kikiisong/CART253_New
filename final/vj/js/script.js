/**
 * VJ
 * Kiki
 * 
 * Experiments before coming up with the A Rusty Dream project
 */

"use strict";

// available ascii characters
const symbols = " !\"#$%&'()*+,-./0123456789:;<=>?";
// colors
const colorControl = {};

// text size and gap size
const txtSize = 10;
const txtGap = 10;

// character and color map as 2d arrays
let asciiMap = undefined;
let colorMap = undefined;

// column and row numbers of the grid
let cols, rows;

//the list of .wav file names
const beatNames = [
    'kick', 'snare', 'hihat',
    'openhat', 'clap', 'tom',
    'perc', 'cowbell', 'crash'
];

// sound file of beats
let beatSounds = [];

/**
 * set up the project
*/
async function setup() {
    createCanvas(800, 800);
    // set angle mode
    angleMode(DEGREES);
    // initialize color and character maps
    initColors();
    initMaps();
    // set to no cursor
    noCursor(); 

    // load beats
    for (let i = 0; i < beatNames.length; i++) {
        beatSounds.push(await loadSound(`assets/sounds/${beatNames[i]}-808.wav`));
    }
}

/**
 * draw visuals accordingly
*/
function draw() {
    background("#000000");

    // key inputs to trigger sound and visual
    // each key triggers a sound and a visual
    if (keyIsPressed) {
        userStartAudio();
        switch (key) {
            case '1': rain(); beatSounds[0].play();break;
            case '2': virusSpread(); beatSounds[1].play(); break;
            case '3': letterBlink(); beatSounds[2].play(); break;
            case '4': rainbowBlink(); beatSounds[3].play(); break;
            case '5': mouseSpreadColor(); beatSounds[4].play(); break;
            case '6': clouds(); beatSounds[5].play(); break;
        }
    }

    // drawing the triggered visual
    drawLetters();
}

/**
 * initialize color settings
 */
function initColors(){
    colorMode(HSB);
    colorControl.blank = color(0, 0, 100);
}

// initialize ascii character map
function initMaps() {
    cols = ceil(width / txtGap);
    rows = ceil(height / txtGap);

    asciiMap = [];
    colorMap = [];
    for (let i = 0; i < cols; i++) {
        asciiMap[i] = [];
        colorMap[i] = [];
        for (let j = 0; j < rows; j++) {
            asciiMap[i][j] = symbols[floor(random(symbols.length))];
            colorMap[i][j] = colorControl.blank;
        }
    }
}

/** 
 * draw letters based on maps
 */ 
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

/*function simple() {
    push();
    textSize(txtSize);
    for (let i = 0; i < asciiMap.length; i++) {
        for (let j = 0; j < asciiMap[i].length; j++) {
            fill(colorMap[i][j]);
            text(asciiMap[i][j], i * txtGap, j * txtGap);
        }
    }
    pop();
}*/

//================ Text Controls =================
/**
 * change grid letter every frame
 */
function letterBlink() {
    for (let i = 0; i < asciiMap.length; i++) {
        for (let j = 0; j < asciiMap[i].length; j++) {
            asciiMap[i][j] = symbols[floor(random(symbols.length))];
        }
    }
}

/**
 * some letters in a randomly defined rectangle disapear
 */ 
function virusSpread() {

    // randomly select the top left corner of the rectangle and the size
    const sqTopx = floor(random(0, rows));
    const sqTopy = floor(random(0, cols));
    const sqSizex = floor(random(0, rows-sqTopx));
    const sqSizey = floor(random(0, cols-sqTopy));

    for(let i =sqTopx; i < sqSizex; i++){
        for(let j =sqTopy; j < sqSizey; j++){
            //2nd layer of randomness, 50% chance to disappear
            asciiMap[i][j] = random() < 0.5 ? asciiMap[i][j] : ' ';
        }
    }
}

//================ Color Controls =================
/**
 * change color every frame
 */ 
function rainbowBlink() {
    for (let i = 0; i < asciiMap.length; i++) {
        for (let j = 0; j < asciiMap[i].length; j++) {
            colorMap[i][j] = color(random(360), random(100), random(100));
            //text(asciiMap[i][j], i * txtGap, j * txtGap);
        }
    }
}

/*function mouseColor() {
    push();
    for (let i = 0; i < asciiMap.length; i++) {
        for (let j = 0; j < asciiMap[i].length; j++) {
            colorMap[i][j] = color(map(mouseY, 0, height, 0, 360, true), map(mouseX, 0, width, 0, 100, true), 100);
        }
    }
    pop();
}*/

/**
 * A square of color
 * mouse position decides the top left corner of the square, size randomly decided
 */
function mouseSpreadColor() {
    // find top left corner of the square
    const initX = constrain(floor(mouseX / txtGap), 0, cols - 1);
    const initY = constrain(floor(mouseY / txtGap), 0, rows - 1);
    // decides size
    const spreadSize = floor(random(60));

    // end positions capped at the grid edge
    const endX = min(initX + spreadSize, cols);
    const endY = min(initY + spreadSize, rows);

    for (let i = initX; i < endX; i++) {
        for (let j = initY; j < endY; j++) {
            // color also depends on the mouse position
            colorMap[i][j] = color(map(mouseX, 0, height, 0, 360, true), 100, 100);
        }
    }
}

let tx = 0;

// based on example Op Art 6 by Pippin Barr
/**
 * Cloud of colors
 */
function clouds() {
    // controls size of cloud
    const scale = 0.05;
    for (let i = 0; i < asciiMap.length; i++) {
        for (let j = 0; j < asciiMap[i].length; j++) {
            // generate noise and map it to hue
            const n = noise(i * scale, j * scale, tx);
            colorMap[i][j] = color(map(n, 0.2, 0.8, 100, 360), 100, 100);
            // increment time
            tx += 0.00001; 
        } 
    }
}

/**
 * Colored Rain
 */
function rain() {
    // controls size of cloud
    const scale = 0.05;
    // decides the start of the rain
    let i = floor(random(1, asciiMap.length)); 
    let j = floor(random(asciiMap[i].length));
    while (i < asciiMap.length && j < asciiMap[i].length) {
        // generate noise and map it to hue
        const n = noise(i * scale, j * scale, tx);
        colorMap[i][j] = color(map(n, 0.2, 0.8, 100, 360), 100, 100);
        //move diagonally
        i++;
        j++;
        // increment time
        tx += 0.00001;
    }
}
