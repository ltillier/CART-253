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

//setting the scene
let scene = 'title'

async function setup() {
createCanvas(1000,500);
background(250);

titleScreen = await loadImage('assets/images/clown.png');
blu = await loadImage('assets/images/loading/test/hes_blu.png');
geen = await loadImage('assets/images/loading/test/hes_geen.png');
rojo = await loadImage('assets/images/loading/test/hes_rojo.png');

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
loadScene();
}
}

function mousePressed(){
    scene = 'loading'
}

function loadScene(){
    //setup for array of frames that will be looped
    //the current setup for images doesn't work :(
    let load = [blu,geen,rojo]
    let loadIndex = 0

    let loadingImage = load[loadIndex]
    image(loadingImage,500,250,100,100);

    frameRate(12);
    let start = 0
    let finished = 60;

    while(start<finished){
        loadIndex++;
        if(loadIndex>=load.length){
            loadIndex=0;
        }
        start++;
    }
}