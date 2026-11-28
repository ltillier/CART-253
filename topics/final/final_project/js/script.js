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

let panorama = undefined;
let panoramaInfo ={
    x:0,
    y:0
}
let horse = undefined;
let horseInfo ={
    x:500,
    y:350
}

async function setup() {
createCanvas(1000,500);
panorama = await loadImage('assets/images/clown.png');
horse = await loadImage('assets/images/vecteezy_stunning-chestnut-horse-profile-isolated-brown-horse-image_59486868.png');
background(0);

}


/**
 * draws background, foreground, and horse
*/
function draw() {
    //background, test
image(panorama,panoramaInfo.x,panoramaInfo.y,2000,500);
//foreground, test
rect(0,400,1000,100);
//player horse, test
image(horse,horseInfo.x,horseInfo.y,100,100);

}

//moves the horse based on mouse movement
//when the mouse is clicked, the horse moves. movement direction is based on mouse location

//moves the background when the horse is close enough to the edge of the canvas
function moveScene(){
    if(horseInfo.x>500){
        sceneInfo.x=sceneInfo.x-1
    }
}


function mouseClicked(){
    //horse location is fixed, background location isn't
    //clicking the mouse moves the background
    //horse direction is decided by mouse location
    //i dont need a function to determine horse direction bc subtracting mouseX from horseX returns the correct value
    //how much does the background move
    let moveDistance = horseInfo.x-mouseX;
    panoramaInfo.x=panoramaInfo.x+moveDistance;

    
}

