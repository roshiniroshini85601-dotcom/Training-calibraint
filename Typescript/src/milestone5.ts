//union 

// type a=string|number;
// let obj:a="roshini";
// obj=8

//this is for object
// type a={
//     name:string
// }
// type b={
//     age:number
// }
// type ab=a|b;
// let obj:ab={
//     name:"ros",
//     age:0
// }
// console.log(obj);


//intersaction

// type a={
//     name:string
// }
// type b={
//     age:number
// }
// type ab=a&b;



//conditional types

// type x<T>= T extends number?"number exist":"not a number";
// let a:x<number>="number exist";
// let b:x<string>="not a number";
// console.log(a);
// console.log(b);



// type x<T>=T extends string?"string exist":"does not exist";
// let a:x<string>="string exist";
// let b:x<number>="does not exist"



//mapped type -> i want to change all types to strings means i use mapped type

// interface user{
//     name:string;
//     age:number;
// }
// type ct={
//     [k in  keyof user]:string;
// };
// let obj:ct={
//     name:"roshini",
//     age:"23"
// }
// console.log(obj);



// type User = {
//   name: string
//   age: number
// }

// type OptionalUser = {
//   [K in keyof User]?: User[K]  // here it becomes optional
// }
// let obj:OptionalUser={
//     name:"roshini"
// }
// console.log(obj);
