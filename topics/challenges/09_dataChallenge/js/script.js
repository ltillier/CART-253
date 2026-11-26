/**
 * Terrible New Car
 * Pippin Barr
 * 
 * A program to generate new car model names using dinosaurs.
 * 
 * Uses:
 * Darius Kazemi's corpora repository
 * https://github.com/dariusk/corpora/tree/master
 */

"use strict";

let carData = undefined;
let horseData = undefined;
let langData = undefined;
let lang = "fr";

// Starts with the instruction
let carName = "Click to generate a car name.";

/**
 * Create the canvas
*/
async function setup() {
    createCanvas(600, 400);
    
    horseData = await loadJSON('assets/data/horses.json');
    carData = await loadJSON('assets/data/cars.json');
}

/**
 * Display the current main text (either instructions or a car)
*/
function draw() {
    background(0);

    push();
    fill("pink");
    textAlign(CENTER, CENTER);
    textSize(32);
    text(carName, width / 2, height / 2);
    pop();
}

/**
 * Generate a new car name
 */
function mousePressed() {
    let newCar = random(carData.cars);
    let newHorse = random(horseData.horses);
    carName = newCar +' '+ newHorse;
    console.log(newHorse);
}