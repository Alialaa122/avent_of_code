// read the file and extract ids 
// make an object and aggregate each id with the how many times does it appear in the file {751 : 20} , {id:count} // hashMap 
// sort the object with the most frequent ids (top 3)
// get the first 3 then multiply them 

import fs from "fs"

const input = 'input.txt'

const ids = fs.readFileSync(input ,{encoding:"utf8"}).replace(/\r\n?/g,"\n").split("\n")

let idsMap = new Map();

for(let i = 0 ; i < ids.length ; i++){
    idsMap.set(ids[i], (idsMap.get(ids[i]) || 0 ) + 1 )
}   

// converting the map into array with Array.from ()
// then we sort it in descending order with .sort()
// then we get the top 3 highest counted ids with .slice()

const newMap = Array.from(idsMap).sort( (a,b) => a[1] - b[1] ).slice(0,3)

// extract only ids and multiply them

const top3Ids = newMap.map((element)=> element[0]).
                       reduce((accumulator, currentValue)=> accumulator * currentValue , 1 )


console.log(top3Ids) // 71020800


// if we need the least 3 common we basically swap the sorting technique 

// const newMap = Array.from(idsMap).sort( (a,b) => a[1] - b[1] ).slice(0,3)

// top 3 common = 71020800
// least 3 common = 31507434

