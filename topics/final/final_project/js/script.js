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
//testing my walk animation
let walkLeft = undefined;
let walkRight = undefined;
let trot = undefined;
let canter = undefined;
let turn = undefined;
let idle = undefined;

let horse={
    x:500,
    y:400,
    size:50,
}

//testing json for fun horse facts
let horseData;
let fact;

//setting the scene
let scene = 'title'

// //testing array for scenes so progression makes sense
// let scenes = ["title","loading","loaded","panorama"];
// let sceneIndex = 1;

async function setup() {
createCanvas(1000,500);
background(250);

titleScreen = await loadImage('assets/images/clown.png');
blu = await loadImage('assets/images/loading/test/hes_blu.png');
geen = await loadImage('assets/images/loading/test/hes_geen.png');
rojo = await loadImage('assets/images/loading/test/hes_rojo.png');
test = await loadImage('assets/images/loading/test/hes_rainbow.gif');
purple = await loadImage('assets/images/loading/test/why_he_ourple.png');

idle = await loadImage('assets/images/sprites/idle.gif');

walkLeft = await loadImage('assets/images/sprites/walk_left.gif');
walkRight = await loadImage('assets/images/sprites/walk_right.gif');

trot  = await loadImage('assets/images/sprites/walk_test.gif');
canter = await loadImage('assets/images/sprites/canter.gif');
turn = await loadImage('assets/images/sprites/turn.gif');


testbackground = await loadImage('assets/images/background/background_placeholder.jpg');

horseData = await loadJSON('assets/data/facts.json');

}

/**
 * draws background, foreground, and horse
*/
function draw() {

//title scene
if(scene==='title'){
image(titleScreen,0,0,500,500);
}

if(scene==='loading'){
background(250);
loadingScreen();

}

if(scene==='loaded'){
background(250);
loadedScreen();
}

if(scene==='panorama'){
    openWorld();
}

}






//function that sets up the world you can play in
function openWorld(){
    //standin for background
    image(testbackground,testview.x,0,2000,500);
    //function that 'draws' player horse - plays gifs depending on what is being done
    drawHorse();
    //determines whether horse is moving (and in what direction), and how long
    moving();
    console.log(facingLeft, turning, isMoving, movingLeft, testview.x, targetX);

}

//floating global variables (probably an issue)
let isMoving = false;
let d;
let targetX;
let movingLeft;
let timeStart;
let timePressed;
let gait;
let facingLeft = false;
let turning = false;

function mousePressed(){
    timeStart = millis();

    //get a random horse fact for the loading screen specifically
    fact = random(horseData.facts);

}

//better version of mouseReleased, it handles the scene transitions
function mouseReleased(){
    //functions that do something (forget the term lol)
    
    //calculate time between press and release
    timePressed = millis() - timeStart;

    //calculate distance between mouseX and playerX
    d = checkDistance();
    //determine target X coordinate for background
    targetX = int(testview.x + d);

    //pick random horse fact

    //scene transitions
    if(scene==="title"){
        scene = "loading";
        setTimeout(itsLoaded, 4000);
    }
    if(scene==="loaded"){
        scene = "panorama";
    }
    if(scene ==="panorama"){
        isMoving = true;
    }
    movingLeft = abs(d)/d > 0;

}

//callback function for loading :P
function itsLoaded(){
    scene = "loaded"
}

//function that determines whether the background is moving
function moving(){
    //only run this if the mouse is clicked/if isMoving is true!
    if(isMoving===true && !turning){
        //move it
        //if you want the horse to 'move' left aka background goes right aka +
        if(movingLeft === true){
            //if the horse is facing left already aka no turn animation needed
            if(facingLeft===true){
                myfunction();
            }
            //otherwise, delay the background movement so it matches the turn time
            else{
                // setTimeout(myfunction(),2500);
            }
        }
        else {
        // //if you want the horse to 'move' right aka background goes left aka -
        // if(targetX<0){
            //if the horse is facing right already aka no delay needed
            if(facingLeft===false){
                myfunction();
            }
            //otherwise delay bg movement to sync with turn time
            else{
                // setTimeout(myfunction(),2500);  
            }
        }
    }
}

// moves background left or right depending on whether targetx is to the left or right of testview.x
function myfunction(){
    if(testview.x < targetX && facingLeft === true){
        moveBackground(1);
    }
    else if(testview.x > targetX && facingLeft === false){
        moveBackground(-1);
    }
    else{
        isMoving = false;
    }
}

//moves background at different speeds depending on timePressed
function moveBackground(direction){
    if(timePressed<1000){
        testview.x+=1*direction;
    }
    else if(timePressed>1000 && timePressed<2000){
        testview.x+=2*direction;
    }
    else if(timePressed>2000 && timePressed<3000){
        testview.x+=3*direction;
    }
    else if(timePressed>3000){
        testview.x+=4*direction; 
    }
}

//function to check the distance between horse and mouse; returns it negative :P
function checkDistance(){
    let d = mouseX-horse.x;
    return -d;
}

//new drawHorse function that hopefully works both ways
function drawHorse(){
    if(isMoving===true){
        if(movingLeft === true){
            if(facingLeft===true){
                moveLeft();
            }
            else {
                playSprite(turn);
                if(turning === false){
                    setTimeout(moveLeft,3000);
                    turning = true;
                }
                
            }
        }
        if(movingLeft === false){
            if(facingLeft===false){
                moveRight();
            }
            else {
                playSprite(turn);
                if(turning === false){                
                    setTimeout(moveRight, 3000);
                    turning = true;
                }
            }
        }
    }
    else{
        playSprite(idle);
    }
}

//determines what gif is used to show horse moving to the left
function moveLeft(){

    turning = false;

    //the horse is facing left
    facingLeft = true;

    if(timePressed<1000){
        playSprite(walkLeft);
    }
    if(timePressed>1000 && timePressed<2000){
        playSprite(trot);
    }
    if(timePressed>2000){
        playSprite(canter);
    }
}

function moveRight(){

    turning = false;

    //the horse is facing right
    facingLeft = false;

    //picks gif based on time between press and release
    if(timePressed<1000){
        playSprite(walkRight);
    }
    if(timePressed>1000 && timePressed<2000){
        playSprite(trot);
    }
    if(timePressed>2000){
        playSprite(canter);
    }
}

//testing function to act as template for various .gifs
function playSprite(sprite){
    image(sprite,horse.x,horse.y,120,100);
}

// //function for random horse fact for loading screen :P
// function pickFact(){
//     let fact = random(horseData.facts);
//     return fact;
// }

// //function for random load time
// function loadTime(){
//     let loadTime = random(24,240);
//     return loadTime;
// }

// let fact;

// function mouseClicked(){
//     b = loadTime();
//     fact = pickFact();

// }

// function loadScene(){
//     //set framerate to 24fps
//     frameRate(24);
//     //conditional for loading
//     if(loaded===true){
//         image(purple,0,0,500,500);
//     }
//     else{
//         image(test,0,0,500,500);
//         text(fact,width/2,height/2);
//     }

//     //loading time is decided based on variables
//     if(a>=b){
//         loaded = true;
//     }
//     else{
//         a++;
//     }


// }



// function loadScene(){
//     //sets the framerate to 24fps
//     frameRate(24);

//     image(test,0,0,500,500);
//     //conditional for if its done loading
//     //if loading is done, display a static image
//     // if(loaded===true){
//     //     // image(purple,0,0,500,500);
//     // }
//     // //if loading is not done, display a gif and text
//     // else{
//     //     image(test,0,0,500,500);
//     //     // text(horseFact,50,250,200,100);
//     // }

//     // //loading time is decided based on variables
//     // if(a>=b){
//     //     loaded = true;
//     // }
//     // else{
//     //     a++;
//     // }

// }



function loadingScreen(){
    frameRate(24);

    image(canter,200,0,400,400);
    text("working now but if you click it changes lol",200,400);
    text(fact,300,300);
}

function loadedScreen(){
    text("click to continue to Open World",200,400,300,500);
}