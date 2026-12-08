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
//test image for background of open world
let testbackground = undefined;
let testview={
    x:0,
    y:0
}
let player={
    x:500,
    y:400
}

//creating data
let horseData = undefined;

//setting the scene
let scene = 'panorama'

async function setup() {
createCanvas(1000,500);
background(250);

titleScreen = await loadImage('assets/images/clown.png');
blu = await loadImage('assets/images/loading/test/hes_blu.png');
geen = await loadImage('assets/images/loading/test/hes_geen.png');
rojo = await loadImage('assets/images/loading/test/hes_rojo.png');
test = await loadImage('assets/images/loading/test/hes_rainbow.gif');
purple = await loadImage('assets/images/loading/test/why_he_ourple.png');

testbackground = await loadImage('assets/images/background/background_placeholder.jpg');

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
if(scene==='panorama'){
    openWorld();
}

}

// function mousePressed(){
//     scene = 'panorama'

// }

    let loaded = false
    let a = 0;
    let b = 24;

function loadScene(){
    //sets the framerate to 24fps
    frameRate(24);

    //conditional for if its done loading
    //if loading is done, display a static image
    if(loaded===true){
        image(purple,0,0,500,500);
    }
    //if loading is not done, display a gif and text
    else{
        image(test,0,0,250,250);
        // text(horseFact,50,250,200,100);
    }

    //loading time is decided based on variables
    if(a>=b){
        loaded = true;
    }
    else{
        a++;
    }

}

// //function to choose a random horse fact
// //ideally, if im not fucking it up, this will be called once, meaning I'll get ONE horse fact
// function getHorseFact(){
//     let horseFact = random(horseData.facts);
//     return horseFact;
// }

//function that sets up the world you can play in
function openWorld(){
    //standin for background
    image(testbackground,testview.x,0,2000,500);
    //standin for the player horse
    fill(0);
    ellipse(player.x,player.y,50);

    if(isMoving===true){
        testview.x = testview.x+1;
    }

}

// function mouseClicked(){
//     let d = mouseX-player.x;
//     testview.x=testview.x+d;
// }

let isMoving = false;

//scene moves based on mouse click - when mouse button released, scene moves accordingly
function mouseReleased(){
    move();
}

function move(){
    //determine distance to move (from function)
    let d = checkDistance();

    //set target to move towards
    let targetX = testview.x+d
    //move if position is not at target
    if(testview.x<targetX){
        isMoving = true;
    }
    //stop moving once target position is reached
    if(testview.x>=targetX){
        isMoving = false;
    }
    console.log(isMoving);
}

function checkDistance(){
    let d = mouseX-player.x
    return d;
}