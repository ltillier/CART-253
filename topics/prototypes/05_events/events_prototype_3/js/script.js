/**
 * Horse Genetics game maybe
 * Laurel Tillier
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/

//variables

//horse object
let horse = {
    x:150,
    y:150,
    size:200,
    edge:25
}

//specifically my json file for horse genetics
let genes;  

//agouti gene (controls pigment placement aka whether points are different than body)
let agouti = undefined;
let a_Index = undefined;

//extension aka MCR1 (controls whether the horse can make black pigment)
let extension = undefined;
let e_Index = undefined;


async function setup() {
    genes = await loadJSON('assets/data/genes.json');
    createCanvas(500,500);

        agouti = genes.genes[0].pigments[1].alleles;
        a_Index = 0;
        extension = genes.genes[0].pigments[0].alleles;
        e_Index = 0;


}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {

    //draw background repeatedly so the text can be read and 'horse' can be visualized :P
    background(100);



    //test for displaying specific alleles of specific gene from JSON file
    let agoutiAllele = agouti[a_Index];
    text(agoutiAllele,100,100,width/2,height/2);
    //MCR1 aka extension
    let ext_Allele = extension[e_Index];
    text(ext_Allele,100,150,width/2,height/2);

    //test for displaying horse
    drawHorse();

}


//event handler to change displayed alleles based on key presses :P
function keyPressed(){
    //'a' controls Agouti
    if(key==="a"){
        a_Index++;
        if(a_Index>2){
            a_Index = 0;
        }
    }
    //'e' controls extension aka MCR1
    if(key==="e"){
        e_Index++
        if(e_Index>2){
            e_Index = 0;
        }
    }
}

let color = 0;
//basic function to test changing color based on changes in what allele combination is chosen
function drawHorse(){ 
    fill(color);   
    rect(horse.x,horse.y,horse.size,horse.size,horse.edge);
  
    //i just wanna note that this code does work i am just trying to find a way to universalize it
    //conditional for agouti aka point pigment expression
    // if(a_Index>1){
    //     //if index is [2] aka if gene is not expressed
    //     color = 0;
    // }
    // else{
    //     //if index is less than [2] aka if gene is expressed
    //     color = 255;
    // }
    // geneExpressed(e_Index);

    let is_a_expressed = geneExpressed(a_Index);
    let is_e_expressed = geneExpressed(e_Index);
    if(geneExpressed(e_Index)===true || geneExpressed(a_Index)===true)
    {
        color = 0;
    }
    else{
        color = 255;
    }

}

let gene_exp = undefined;
//lets do specifically agouti rn... so wild type is black pigment concentrated in points
function geneExpressed(gene_Index){


    if(gene_Index>1){
        //if index is 2 aka, gene is not wild type
        //draw rectangle with some characteristics
        return false;
    }
    else{
        //if gene is expressed
        return true;
    }  

 
}

// function drawPigment(){
//     if()
// }