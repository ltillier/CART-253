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
let horse={
    x:500,
    y:400,
    size:50,
    fill:{
        idle:0,
        moving:255
    }
}

//creating data
let horseData;
let spriteData;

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
spriteData = await loadJSON('assets/data/sprites.json');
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
    gait = "idle"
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


//function that sets up the world you can play in
function openWorld(){
    //standin for background
    image(testbackground,testview.x,0,2000,500);
    //standin for the player horse
    drawHorse();
    moving();
        //p sure that the json thing is just more work than loading images (unless i figure out base64)
    // //testing sprite loading w json
    // let testSprite = spriteData.sprites[0].path;


}

//floating global variables (probably an issue)
let isMoving = false;
let d;
let targetX;
let x;
let timeStart;
let timePressed;
let gait;

function mousePressed(){
    timeStart = millis();

}

//scene moves based on mouse click - when mouse button released, scene moves accordingly
function mouseReleased(){
    //record time between press and release
    timePressed = millis() - timeStart;

    isMoving = true;
    //determine distance to move (from function)
    d = checkDistance();
    //determine target x coordinate for background
    targetX = testview.x+d;

    //testing negative thingy ahahah
    x = abs(d)/d;

}

//new function for moving that I will test
function moving(){
    //only run this if the mouse is clicked/if isMoving is true!
    if(isMoving===true){
        //move it
        //move the background to the right (positive)
        if(x>0){
            if(testview.x<targetX){
                testview.x+=1;
            }
            if(testview.x>=targetX){
                isMoving = false;
            }
        }
        //move background to the left (negative)
        if(x<0){
            if(testview.x>targetX){
                testview.x-=1;
            }
            if(testview.x<=targetX){
                isMoving = false;
            }
        }
        //change the color
        horseColor = horse.fill.moving;
    }
    else{
        horseColor = horse.fill.idle;
    }
    
}


// function move(){

    
//     //set target to move towards
//     let targetLeft = testview.x+d
//     let targetRight = testview.x-d

//     //set movement (based on left or right)
//     //moves canvas RIGHT to make it LOOK LIKE we're moving LEFT
//     if(isMovingLeft===true){
//         testview.x+=1;
//     }
//     //moves canvas left to appear that player is moving right
//     if(isMovingRight===true){
//         testview.x-=1;
//     }

//     //determine whether player is moving left or right
//     //if the mouse is to the right, move the canvas LEFT (negative)
//     if(d>0){
//         //move the scene left
//         if(testview.x>targetRight){
//             isMovingRight = true;
//         }
//         if(testview.x<=targetRight){
//             isMovingRight = false;
//             isMoving = false;
//         }
//     }
//     if(d<0){
//         //move the scene right
//         if(testview.x<targetLeft){
//             isMovingLeft = true;
//         }
//         if(testview.x>=targetLeft){
//             isMovingLeft = false;
//         }
//     }
// }

//function to check the distance between horse and mouse; returns it negative :P
function checkDistance(){
    let d = mouseX-horse.x
    return -d;
}

//function to control/display horse gait
function horseGait(){
    if(gait==="idle"){
        //horse is standing...
    }
}
let horseColor = horse.fill.idle;
function drawHorse(){
    fill(horseColor);
    ellipse(horse.x,horse.y,horse.size);
}


//how to store info for horse movement??? I could do erm. I could do a json file? can i do that?