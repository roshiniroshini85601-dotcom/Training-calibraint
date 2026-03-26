import { type } from "os"
let obj= {
    a: 2,
    b: 3,
    c: 5,
    d: {
        e: "hello",
        f: {
            g: 7,
            h: {
                i: 9,
                j: 2
            }}}}

//using for each loop in object.keys

// function check(obj) {
//     let sum = 0;
//     Object.keys(obj).forEach(key => {
//         if (typeof obj[key] === "object") {
//             sum += check(obj[key]);
//         }
//         else if (typeof obj[key] === "number") {
//             sum += obj[key];
//         }
//     });
//     return sum;
// }
// console.log(check(obj));



// using for of loop in object.values

// function check(obj) {
//     let sum = 0;
//     Object.values(obj).forEach(value=>{
//         if(typeof value =="object"){
//             sum+=check(value);
//         }
//         else if(typeof value =="number"){
//             sum+=value;
//         }
//     })
//     return sum;
// }



//using for of loop in object.entries

// function check(obj){
//     let sum=0;
//     Object.entries(obj).forEach(([key,value])=>{
//         if(typeof value=="object"){
//             sum+=check(value);
//         }else if(typeof value=="number"){
//             sum+=value;
//         }       
//     });
//     return sum;
// }
// console.log(check(obj));



//using reduce method in object.values
// function check(obj) {
//     return Object.values(obj).reduce((sum,value) => {
//         if (typeof value === "object") {
//             return sum + check(value);
//         }
//         if (typeof value === "number") {
//             return sum + value;
//         }
//         return sum;
//     }, 0);
// }
// console.log(check(obj));



//normal for in loop

// function check(obj) {
//     let sum = 0;
//     for (let key in obj) {
//         if (typeof obj[key] === "object") {
//             sum += check(obj[key]);
//         }
//         else if (typeof obj[key] == 'number') {
//             sum += obj[key];
//         }
//     }
//     return sum;
// }
// console.log(check(obj))
