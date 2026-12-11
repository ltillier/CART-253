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
let walk = undefined;
let trot = undefined;
let canter = undefined;
let turn = undefined;
let idle = undefined;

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
walk = await loadImage('assets/images/sprites/walk.gif');
trot  = await loadImage('assets/images/sprites/walk_test.gif');
canter = await loadImage('assets/images/sprites/canter.gif');
turn = await loadImage('assets/images/sprites/turn.gif');


testbackground = await loadImage('assets/images/background/background_placeholder.jpg');

horseData = await loadJSON('assets/data/facts.json');
spriteData = await loadJSON('assets/data/sprites.json');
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
loadScene();
}

if(scene==='loaded'){
background(250);
image(blu,0,0,100,100);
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
// function mouseReleased(){
//         //testing out doing literally everything with one event handler
//         //ok so the other thing i tried didn't work, so we're just gonna work on loading
//         // if(sceneIndex < 3){
//         // sceneIndex++;
//         // }

//         //record time between press and release
//         timePressed = millis() - timeStart;

//         isMoving = true;
//         //determine distance to move (from function)
//         d = checkDistance();
//         //determine target x coordinate for background
//         targetX = testview.x+d;

//         //testing negative thingy ahahah
//         x = abs(d)/d;



// }

//better version of mouseReleased, it handles the scene transitions
function mouseReleased(){
    //functions that do something (forget the term lol)
    
    //calculate time between press and release
    timePressed = millis() - timeStart;

    //calculate distance between mouseX and playerX
    d = checkDistance();
    //determine target X coordinate for background
    targetX = testview.x+d;

    //scene transitions
    if(scene==="title"){
        scene = "loading";
        setTimeout(myfunction, 3000);
    }
    if(scene==="loaded"){
        scene = "panorama";
    }
    if(scene ==="panorama"){
        isMoving = true;
    }
    x = abs(d)/d;
}


//callback function for loading :P
function myfunction(){
    scene = "loaded"
}

//function that determines whether the horse is moving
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
    }
    
}


//function to check the distance between horse and mouse; returns it negative :P
function checkDistance(){
    let d = mouseX-horse.x
    return -d;
}

let horseColor = horse.fill.idle;

function drawHorse(){
    // fill(horseColor);
    // ellipse(horse.x,horse.y,horse.size);

    //testing conditional for displaying horse gaits
    if(isMoving===true){
        //use .gif to show movement
        //if background is moving right (horse 'moving' left)
        if(x>0){
            //play gif of horse walking left
        }
        //if background is moving left
        if(x<0){
            //play gif of horse walking right
            if(timePressed<2000){
                playSprite(walk);
            }
            else if(timePressed<4000 && timePressed>2000){
                playSprite(trot);
            }
            else if(timePressed>4000){
                playSprite(canter);
            }
            
        }
    }
    //if isMoving is false... aka horse is still
    else{
        //use .gif to show idle animation
        playSprite(idle);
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
let a=0;
let b=100;
let loaded = false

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



function loadScene(){
    //sets the framerate to 24fps
    frameRate(24);


    //conditional for if its done loading
    //if loading is done, display a static image
    if(loaded===true){
        // image(purple,0,0,500,500);
    }
    //if loading is not done, display a gif and text
    else{
        image(test,0,0,500,500);
        // text(horseFact,50,250,200,100);
    }

    // //loading time is decided based on variables
    // if(a>=b){
    //     loaded = true;
    // }
    // else{
    //     a++;
    // }

}
//how to store info for horse movement??? I could do erm. I could do a json file? can i do that?