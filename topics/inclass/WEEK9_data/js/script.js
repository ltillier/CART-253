/**
 * Title of Project
 * Author Name
 * 
 */

"use strict";

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/

let x_f1 = 200;
let f1_width = 10;
let f1_height = 150;
let y_f1 = 350;
let f1_petal_width = 75;

let x_f2 = 300;
let f2_width = 10;
let f2_height = 100;
let y_f2 = 400;
let f2_petal_width = 50;

let x_f3 = 350;
let f3_width = 10;
let f3_height = 200;
let y_f3 = 300;
let f3_petal_width = 100;


let flowerOne = {
    x:200,
    y:350,
    width:10,
    height:150,
    petal:75
}

let flowerTwo = {
    x:300,
    y:400,
    width:10,
    height:400,
    petal:50
}

let flowerThree = {
    x:350,
    y:300,
    width:10,
    height:200,
    petal:100
}

let monki = undefined;
let bee = undefined;

async function setup() {
    monki = await loadImage('assets/images/monkii.png');
    bee = await loadImage('assets/images/bee.png');
    createCanvas(500,500);
    noCursor();
}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background('DodgerBlue');
    imageMode(CENTER);
    
    //makin flowers
    //stem
    push();
    noStroke();
    fill('LimeGreen');
    rect(x_f1,y_f1,f1_width,f1_height);
    pop();

    //petals
    push();
    strokeWeight(10);
    stroke('DarkOrchid');
    fill('Yellow');
    ellipse(x_f1+f1_width/2,y_f1+f1_width/2,f1_petal_width);
    pop();

    //second flower
        //stem
    push();
    noStroke();
    fill('LimeGreen');
    rect(x_f2,y_f2,f2_width,f2_height);
    pop();

    //petals
    push();
    strokeWeight(10);
    stroke('DarkOrchid');
    fill('Yellow');
    ellipse(x_f2+f2_width/2,y_f2+f2_width/2,f2_petal_width);
    pop();

    //third flower
        push();
    noStroke();
    fill('LimeGreen');
    rect(x_f3,y_f3,f3_width,f3_height);
    pop();

    //petals
    push();
    strokeWeight(10);
    stroke('DarkOrchid');
    fill('Yellow');
    ellipse(x_f3+f3_width/3,y_f3+f3_width/2,f3_petal_width);
    pop();
    

    push();   
    tint(255,255,0,75);
    image(monki,flowerThree.x+5,flowerThree.y+5,100,100);

    pop();
    
    image(bee,mouseX,mouseY,100,100);

    
}

function createFlower(stemX,stemY,stemW,stemH,petalWidth) {

}