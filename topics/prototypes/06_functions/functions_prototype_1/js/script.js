/**
 * INVOKER
 * LAUREL TILLIER
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

//variables parking lot
let invoker = {
    x:250,
    y:250,
    size:50,
    color:255
}

let spells = [
    {
        x:200,
        y:200,
        speed:5,
        size:25,
        direction:1


    }
]

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
function setup() {
    createCanvas(500,500);
}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background("#453047");

    //draw the invoker
    push();
    fill(invoker.color);
    ellipse(invoker.x,invoker.y,invoker.size);
    pop();

    for(let spell of spells){
        drawSpell(spell);
        moveSpell(spell);
    }

}


function mousePressed(){
    let spell = createSpell();
    spells.push(spell);
}

function createSpell(){
    let spell = {
        x:invoker.x,
        y:invoker.y,
        speed:random(0,50),
        size:random(5,100),
        directionX:random(-1,1),
        directionY:random(-1,1),
        lasts:100
    }
    
    return spell;
}

function drawSpell(spell){
    push(0);
    fill(100);
    ellipse(spell.x, spell.y, spell.size);
    pop();
}


function moveSpell(spell){
    spell.x += spell.directionX*spell.speed;
    spell.y += spell.directionY*spell.speed;

    if(spell.x>=width || spell.x<=0){
        spell.directionX = spell.directionX*-1;
    }
    if(spell.y>=height || spell.y<=0){
        spell.directionY = spell.directionY*-1;
    }
}

// function removeSpell(spell){
//     if(spell.lasts=0){
//         spell.splice(spell)
//     }
// }