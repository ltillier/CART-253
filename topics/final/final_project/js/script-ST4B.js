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

let scene = undefined;
let sceneInfo ={
    x:0,
    y:0
}
let horse = undefined;
let horseInfo ={
    x:100,
    y:350
}

async function setup() {
createCanvas(1000,500);
scene = await loadImage('assets/images/clown.png');
horse = await loadImage('assets/images/vecteezy_stunning-chestnut-horse-profile-isolated-brown-horse-image_59486868.png');
background(0);
noCursor();

}


/**
 * draws background, floor, and horse
*/
function draw() {
image(scene,sceneInfo.x,sceneInfo.y,2000,500);
rect(0,400,1000,100);
image(horse,horseInfo.x,horseInfo.y,100,100);
moveScene();
}

//moves the horse based on key movement
function keyPressed(){
    if(key==='d'){
horseInfo.x+=1
    }
    if(key==='a'){
horseInfo.x-=1
    }
}

//moves the background when the horse is close enough to the edge of the canvas
function moveScene(){
    if(horseInfo.x>500){
        sceneInfo.x=sceneInfo.x-1
    }
}


//NOTE: change horse movement from key to mouse - move the horse based on distance between horsex and mousex, move positive if it's in the right and negative if it's left, very easy bro u got this