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
let blue = undefined;
let green = undefined;
let red = undefined;
let purple = undefined;

//setting the scene
let scene = 'title'

async function setup() {
createCanvas(1000,500);
background(250);

titleScreen = await loadImage('assets/images/clown.png');
blue = await loadImage('assets/images/loading/test/hes_blu.png');
green = await loadImage('assets/images/loading/test/hes_geen.png');
red = await loadImage('assets/images/loading/test/hes_rojo.png');

}


/**
 * draws background, foreground, and horse
*/
function draw() {

//title scene
if(scene==='title'){
image(titleScreen,0,0,500,500);
}
if(scene==='charCreate'){
image(blue,0,0,100,100);
}
if(scene==='loading'){

}
}

function mousePressed(){
    scene = 'charCreate'
}