/**
 * FERAL HORSE
 * Laurel Tillier
 * 
 * Final project for CART 253 - click the mouse to move a feral horse around the canvas.
 * The horse moves faster if you click for longer, and moves as far as you click. 
 * I'm not done yet... but i don't know if I ever will be
 */

"use strict";

/**
 * Create variables, create canvas and background, and load needed images
*/

//variables parking lot

//creating images
let titleScreen = undefined;

//test image for background of open world
let testbg = undefined;
let testview={
    x:500,
    y:150,
    width:6000,
    height:300
}
//testing my walk animation
let walkLeft = undefined;
let walkRight = undefined;

let trotLeft = undefined;
let trotRight= undefined;

let canterLeft = undefined;
let canterRight = undefined;

let turnLeft = undefined;
let turnRight = undefined;

let idleLeft = undefined;
let idleRight = undefined;

let horse={
    x:500,
    y:250,
    size:50,
}

//testing json for fun horse facts
let horseData;
let fact;

//setting the scene
let scene = 'title'

async function setup() {
    //creates a wide, short canvas
createCanvas(1000,300);
background(250);
imageMode(CENTER);
textAlign(CENTER);

titleScreen = await loadImage('assets/images/clown.png');

idleLeft = await loadImage('assets/images/sprites/idle_left.png');
idleRight = await loadImage('assets/images/sprites/idle_right.png');

//loading images for walk animation
walkLeft = await loadImage('assets/images/sprites/walk_left.gif');
walkRight = await loadImage('assets/images/sprites/walk_right.gif');

trotLeft  = await loadImage('assets/images/sprites/trot_left.gif');
trotRight = await loadImage('assets/images/sprites/trot_right.gif');

canterLeft = await loadImage('assets/images/sprites/canter_left.gif');
canterRight = await loadImage('assets/images/sprites/canter_right.gif');

turnLeft = await loadImage('assets/images/sprites/turn_left.gif');
turnRight = await loadImage('assets/images/sprites/turn_right.gif');


testbg = await loadImage('assets/images/background/background_paper.jpg');

horseData = await loadJSON('assets/data/facts.json');



}

/**
 * draws different scenes based on a variable controlled by mouseReleased
*/
function draw() {

if(scene==='title'){
    titleScene();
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

function titleScene(){
    background(250);
    push();
    noStroke();
    fill(50);
    rect(250,200,500,50,20);
    pop();
    push();
    fill(255);
    text("click to play",width/2,225);
    pop();
}

//function that sets up the world you can play in
function openWorld(){
    //standin for background
    image(testbg,testview.x,testview.y,testview.width,testview.height);
    //function that 'draws' player horse - plays gifs depending on what is being done
    drawHorse();
    //determines whether horse is moving (and in what direction), and how long
    moving();
}

//floating global variables (probably an issue)
let isMoving = false;
let d;
let targetX;
let movingLeft;
let timeStart;
let timePressed;
let loadTime;
let facingLeft = false;
let turning = false;

function mousePressed(){
    timeStart = millis();

    //get a random horse fact for the loading screen specifically
    fact = random(horseData.facts);

    //picks random integer to determine time spent on 'loading' scene
    loadTime = int(random(3000,10000));

}

//handles the scene transitions and the movement.... pretty much everything that happens happens here
function mouseReleased(){
    //functions that do something
    
    //calculate time between press and release
    timePressed = millis() - timeStart;

    //calculate distance between mouseX and playerX
    d = checkDistance();
    //determine target X coordinate for background
    targetX = int(testview.x + d);

    //scene transitions
    if(scene==="title"){
        scene = "loading";
        setTimeout(itsLoaded, loadTime);
    }
    if(scene==="loaded"){
        scene = "panorama";
    }
    if(scene ==="panorama"){
        isMoving = true;
    }

    //is the horse moving left?
    movingLeft = abs(d)/d > 0;

}

// function getLoadtime(){
//     let loadTime = random(1000,5000);
//     return loadTime;
// }

//callback function for loading
function itsLoaded(){
    scene = "loaded"
}

//function that determines whether the background is moving, to where, and how fast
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
        }
        else {
        // //if you want the horse to 'move' right aka background goes left aka -
        // if(targetX<0){
            //if the horse is facing right already aka no delay needed
            if(facingLeft===false){
                myfunction();
            }
        }
    }
}

//determines whether to move the background left, right, or to stop movement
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

//moves background at different speeds depending on timePressed (matches with drawHorse function!)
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

//draws the horse based on what it is 'doing' - separate animations will play based on movement, direction, speed
function drawHorse(){
    if(isMoving===true){
        if(movingLeft === true){
            if(facingLeft===true){
                moveLeft();
            }
            else {
                playSprite(turnLeft);
                if(turning === false){
                    setTimeout(moveLeft,2000);
                    turning = true;
                }
                
            }
        }
        if(movingLeft === false){
            if(facingLeft===false){
                moveRight();
            }
            else {
                playSprite(turnRight);
                if(turning === false){                
                    setTimeout(moveRight, 2000);
                    turning = true;
                }
            }
        }
    }
    else{
        if(facingLeft === true){
            playSprite(idleLeft);
        }
        else{
            playSprite(idleRight);
        }
    }
}

//determines what gif is used to show horse moving to the left
function moveLeft(){
    //if the horse is walking, its not turning
    turning = false;

    //the horse is facing left
    facingLeft = true;

    if(timePressed<1000){
        playSprite(walkLeft);
    }
    if(timePressed>1000 && timePressed<2000){
        playSprite(trotLeft);
    }
    if(timePressed>2000){
        playSprite(canterLeft);
    }
}

//determines what gif is used to show horse movement towards the right
function moveRight(){
    //if the horse is walking, its not turning
    turning = false;

    //the horse is facing right
    facingLeft = false;

    //picks gif based on time between press and release
    if(timePressed<1000){
        playSprite(walkRight);
    }
    if(timePressed>1000 && timePressed<2000){
        playSprite(trotRight);
    }
    if(timePressed>2000){
        playSprite(canterRight);
    }
}

//factory function to draw horse gifs
function playSprite(sprite){
    image(sprite,horse.x,horse.y,120,100);
}

//displays when the scene is 'loading', displays gif and text
function loadingScreen(){
    frameRate(24);

    image(canterRight,width/2,height/2,300,300);
    text(fact,width/2,275);
}

//displays when the scene is done 'loading'
function loadedScreen(){
    text("click to continue to Open World",width/2,275);
}