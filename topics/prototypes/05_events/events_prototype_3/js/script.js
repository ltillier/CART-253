/**
 * Horse Genetics Visualiser
 * Laurel Tillier
 * 
 * Press different keys to change which genes related to horse coat color are expressed - make your dream horse...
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

//pigmentation genes
    //agouti gene (controls pigment placement aka whether points are different than body)
    let agouti = undefined;
    let a_Index = undefined;

    //extension aka MCR1 (controls whether the horse can make black pigment)
    let extension = undefined;
    let e_Index = undefined;

//dilution genes!
    //dun
    let dun = undefined;
    let d_Index = undefined;

    //cream
    let cream = undefined;
    let cr_Index = undefined;

    //pearl
    let pearl = undefined;
    let prl_Index = undefined;

    //champagne
    let champagne = undefined;
    let ch_Index = undefined;

    //silver
    let silver = undefined;
    let z_Index = undefined;



async function setup() {
    genes = await loadJSON('assets/data/genes.json');
    createCanvas(500,500);

        //pigment
        agouti = genes.genes[0].pigments[1].alleles;
        a_Index = 0;
        extension = genes.genes[0].pigments[0].alleles;
        e_Index = 0;
        
        //dilution
        cream = genes.genes[1].dilution[0].alleles;
        cr_Index = 0;

        pearl = genes.genes[1].dilution[1].alleles;
        prl_Index = 0;
        champagne = genes.genes[1].dilution[2].alleles;
        ch_Index = 0;
        silver = genes.genes[1].dilution[3].alleles;
        z_Index = 0;
        dun = genes.genes[1].dilution[4].alleles;
        d_Index = 0;


}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    //draw background repeatedly so the text can be read and 'horse' can be visualized :P
    background(100);
    fill(0);
    //test for displaying specific alleles of specific gene from JSON file
    let agoutiAllele = agouti[a_Index];
    text(agoutiAllele,100,100,width/2,height/2);
    //MCR1 aka extension
    let ext_Allele = extension[e_Index];
    text(ext_Allele,100,150,width/2,height/2);

    //basic dilution setup
    let creamAllele = cream[cr_Index];
    text(creamAllele,100,200,width/2,height/2);

    //special, more than 3 strings in the array...
    let dunAllele = dun[d_Index];
    text(dunAllele,100,250,width/2,height/2);

    let silverAllele = silver[z_Index];
    text(silverAllele,100,300,width/2,height/2);
    //test for displaying horse
    drawHorse();


}

//factory function for displaying genes
function alleleText(geneAllele, gene, gene_index,y){
    // let geneAllele = gene[gene_index];
    text(geneAllele,100,y,width/2, height/2);
}


//event handler to change displayed alleles based on key presses :P
function keyPressed(){
    //'a' controls Agouti
    if(key === "a"){
        a_Index++;
        if(a_Index>2){
            a_Index = 0;
        }
    }
    //'e' controls extension aka MCR1
    if(key === "e"){
        e_Index++
        if(e_Index>2){
            e_Index = 0;
        }
    }
    if(key === "c"){
        cr_Index++;
        if(cr_Index>2){
            cr_Index = 0;
        }
    }
    if(key === "d"){
        d_Index++;
        if(d_Index>5){
            d_Index = 0;
        }
    }
    if(key === "z"){
        z_Index++;
        if(z_Index>2){
            z_Index=0;
        }
    }
    
}

let color = 0;
let color_chestnut = 'red'
let color_cr = 'blue'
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

    let is_c_expressed = geneExpressed(cr_Index);
    // if(geneExpressed(e_Index)===true || geneExpressed(a_Index)===true)
    // {
    //     color = 0;
    // }
    // else{
    //     color = 255;
    // }

    //conditional for pigmentation genes aka the basic stuff
    if(is_e_expressed === true){
        if(is_a_expressed === true){
            color = 150;
        }
        else{
            color = 0;
        }
    }
    else if(is_e_expressed === false){
        color = 'blue'
    }

    // if(is_c_expressed === true){
    //     diluteHorse(color_cr);
    // }
    // else{
        
    // }
    console.log(is_c_expressed, is_a_expressed, is_e_expressed);
}
    //conditional for dilution genes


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

function diluteHorse(color){
    push();
    fill(color);
    rect(horse.x,horse.y,horse.size,horse.size,horse.edge);
    pop();
}