/**
 * FERAL HORSE
 * Laurel Tillier
 * 
 * Final project for CART 253 - right now all I know is that I want it to be about horses.
 */

"use strict";

/**
 * Create variables, create canvas and background, and load needed images
*/

//variables parking lot

//creating images
let titleScreen = undefined;
//specifically for testing my loading setup
let blu = undefined;
let geen = undefined;
let rojo = undefined;
let purple = undefined;
let test = undefined;

//creating data
let horseData = undefined;

//setting the scene
let scene = 'title'

async function setup() {
createCanvas(1000,500);
background(250);

titleScreen = await loadImage('assets/images/clown.png');
blu = await loadImage('assets/images/loading/test/hes_blu.png');
geen = await loadImage('assets/images/loading/test/hes_geen.png');
rojo = await loadImage('assets/images/loading/test/hes_rojo.png');
test = await loadImage('assets/images/loading/test/hes_rainbow.gif');
purple = await loadImage('assets/images/loading/test/why_he_ourple.png');

horseData = await loadJSON('assets/data/facts.json');

}


/**
 * draws background, foreground, and horse
*/
function draw() {
image(blu,700,250,200,200);

//title scene
if(scene==='title'){
image(titleScreen,0,0,500,500);
}
if(scene==='charCreate'){
background(250);
image(blu,0,0,100,100);
}
if(scene==='loading'){
background(250);
loadScene();
}
}

function mousePressed(){
    scene = 'loading'
}

    let loaded = false
    let a = 0;
    let b = 50;

function loadScene(){
    //sets the framerate to 24fps
    frameRate(24);

    //choose a random horse fact
    let horseFact = random(horseData.facts);
    console.log(horseFact);

    //conditional for if its done loading
    //if loading is done, display a static image
    if(loaded===true){
        image(purple,0,0,500,500);
    }
    //if loading is not done, display a gif and text
    else{
        image(test,0,0,250,250);
        text(horseFact,250,250,100,100);
    }

    if(a>=b){
        loaded = true;
    }
    else{
        a++;
    }

}