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
        size:25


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
        x:mouseX,
        y:mouseY,
        speed:random(0,100),
        size:random(5,100)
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
    spell.x += random(-spell.speed,spell.speed);
    spell.y += random(-spell.speed, spell.speed);
}