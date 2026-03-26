// function doso(){
//     for(let i=0;i<5;i++){
//         console.log(i);
//     }
//     console.log("finally"+i); 
// }
// doso();
// let a:number;
// let b:string;
// let c:boolean;
// let d:number[]=[1,2,3];
// let e:any[]=[1,"pappu"];

// enum color{red=1,black=2,pink=3};
// let backgroundColor=color.red;
// let f:unknown="roshini";
// if(typeof f=="string"){
//     console.log(f.toLowerCase());   
// }

//primitive

//boolean
// let istrue:boolean=true;
// let things:string="roshini";
// //void ->it doesnt return any value used to perform task in click button doesnot return anyhting but in js it return undefined
// function greet(): void {
//   console.log("Hello Roshini");
// }
// null and undefined in ts check first before use
// let ans:string|null=null;
// if(ans!=null){
// console.log(ans.toUpperCase());
// }
// // undefined
// let res:string|undefined=undefined;
// if(res!=undefined){
//     console.log(res.toLowerCase());
// }

//object types 1st=interface 
//blueprint for object what properties it should have and what type to be it => structure of a object it teels
interface person{
    name:string;
    age:number;
}
let user:person={
    name:"roshini",
    age:8
};

// class person{
//         worrk1:string;
//         work2:string;
//         work3:number;  
//     constructor(worrk1:string,work2:string,work3:number){
//         this.worrk1=worrk1;
//         this.work2=work2;
//         this.work3=work3;
//     }
//     grert(){
//         console.log(this.work2+""+this.work3);
        
//     }
// }
// let obj=new person("eat","sleep",9);
// obj.grert();

//enum defined fixed constant value with name
// enum person{
//     person1="roshini",
//     person2="anu",
//     person3="mn"
// }
// let res=person.person1;
// console.log(res);

//fixed type and fixed order not like array maintains order

// type tup=[string,number];
// const user1:tup=["roshini",78];
// const user2:tup=["anu",9];
// console.log(user1,user2);

//object type we can use inline no need of interface or trype

// function obj(p:{x:number,y:number}){
//     return p.x+p.y;
// };
// console.log(obj({x:10,y:20}))

//any type accept any data type causes no error but may have crash in runtime  we should use only when we dont know what type it is
//  let ex:any="roshini";
//  console.log(ex.toUpperCase());//no error it would show error 

 //unknown also accept any type but need to check type before
//   let ex:unknown="roshini";
//   if(typeof ex=="string"){
//  console.log(ex.toUpperCase());
//   }
 
//void returns undefined no return value functin completes
//never returns nothinf function stops

// function greet(){
//     throw new Error("This is eror");
// }
// console.log(res+"Helo");

// typeguards
//typeof for string|number-> narrowing primitive type confirming which type

//instance of Checks if an object is created from a specific class.

// class animal{
//     dog(){
//     console.log("barking");
//     }
// }
// class birds{
//     parrot(){
//         console.log("shouting");
        
//     }
// }
// let pet:animal|birds=new animal();
// if(pet instanceof animal){
//     pet.dog();
// }else{
//     pet.parrot();// never is coming because ts known that it returns nothing  thays hy error
// }

//equality tkes 2 type same x===y

// function res(x:string|boolean, y:string|number){
//     if(x===y){
//         console.log(x.toUpperCase());   
//     }
// }res("roshini","roshini");

//truthiness 
// 0
// "" (empty string)
// null
// undefined
// false

//type predicate
//create own type checking function
// function isstring(value:unknown):value is string{
//     return typeof value==="string";
// }
// let f:unknown="roshini";
// if(isstring(f)){
//     console.log(f.toUpperCase());
// }
//type assertions means it knows the type better than the compiler

//as type->trust me

// let value:unknown="roshini";
// console.log((value as string).length);

// // as any

// let name:string="rosh";
// let new:name as any;
// new=10;

//no-null assertion means giving ! that tell it is not null

// let ans:string|null="roshini";
// if(ans!==null){
//     console.log(ans.toLowerCase());
// }


//satisfies

// type user={
//     name:string;
//     age:number;
// }

// let users={
//     name:"roshi",
//     age:5
// }satisfies user;

// //union allows both

// function both(x:string|number){
//     console.log(x);
    
// }
// both("roshini");
// both(34);

// //intersaction combines multiple type into one type

// interface a{
//     name:string;
// }
// interface b{
//     age:number;
// }
// type ab=a&b;
// let ans:ab={
//     name:"roshini",
//     age:9
// };
// console.log(ans);

// type alias name give to the type

//keyofOperator

// interface n{
//     name:string;
//     age:number;
// }
// type ans=keyof n;
// let res:ans="name";
// res="age";
// console.log(res);

//readonly
// interface animal{
//   name:string;
//   readonly id:number;
// }
// let res:animal;
// res={
//     name:"roshini",
//     id:5
// }
// res.name="anu";
// res.id=6;
// console.log(res);


//function syntax

// function add(a:number,b:number):number{ //return type should be also number 
//     return a+b;
// }
// console.log(add(5,6));

//arrow function
// const a=(a:number,b:number):number=>{
//     return a*b;
// }
// console.log(a(5,6));


//function overloading
// function add(a:number,b:number):number;
// function add(a:string,b:string):string;
// function add(a:any,b:any):any{
//     return a+b;
// }
// console.log(add(5,56));
// console.log(add("hello","world"));

//class syntax

// class person{
//     constructor(public name:string,public age:number){
//         this.name=name;
//         this.age=age;
//     }
//     greet():void{
//         console.log("hello world "+this.name);
//     }
// }
// let obj=new person("hello",6);
// obj.greet();

//class in private 
// class person{
    
//     constructor(public name:string,private age:number){
//         this.name=name;
//         this.age=age;
//     }
//     greet():void{
//         console.log("hello world "+this.name+this.age);
//     }
//     getage(){
//         return this.age;
//     }
//     setage(value:number){
//         this.age=value;
        
//     }
// }
// let obj=new person("hello",6);
// obj.greet();
// obj.setage(60);
// console.log(obj.getage());

//generic type  
// function nowstring(value:string):string{
//     return value;
// }
// console.log(nowstring("hello")); //it only works with string type

// function nowany<T>(value:T):T{
//     return value;
// }
// let res=nowany("value");
// let fres=res.toUpperCase();
// console.log(fres);

//adding contraints in generic type


// interface len{
//     length:number;
// }

// function a<T>(value:T):T{
//     console.log(value.length);
//     return value;
// }
// let res=a("Hello");
// console.log(res);


//to retrieve particular property in objecr// to retrieve the property in the object 

// function retrieve<T,K extends keyof T>(obj:T,key:K):T[K]{
//     return obj[key];
// }

// let obj={
//     name:"roshini",
//     age:21
// }
// console.log(retrieve(obj,"age"));


//difference on any is it removes type checking but Tkeeps the type that value is 


//utility types->modify existing type
//object modifiers 

//partial

// interface user{
//     name:string;
//     age:23;
// }
// let ans:Partial<user>;
// ans={
//     name:"roshini"
// }
// console.log(ans); //age is optional

//Readonly

// interface user{
//     name:string;
//     age:number;
// }
// let ans:Readonly<user>;
// ans={
//     name:"roshini",
//     age:8
// }
// ans.age=10//wont work
// console.log(ans);

//Record
// // why we are not using interface we cannot add new valuese thats why
// type ans=Record<string,number>
// let res:ans={
//     Roshini:89,
//     roas:0
// }
// console.log(res);

//pick 
// interface a{
//     name:string;
//     age:number;
// }
// type p=Pick<a,"name">;
// let ans:p={
//     name:"rosh",

// }
// console.log(ans);


//omit

// interface a{
//     name:string;
//     age:number;
// }
// type res=Omit<a,"age">;
// let ans:res={
// name:"roshini"
// };
// console.log(ans);

//polymorphism

// class animal{
//     sound(){
//         console.log("animals make own sound");
//     }
// }
// class dog extends animal{
//      sound(){
//         console.log("dog barks");
//     }
// }
// class cat extends animal{
//      sound(){
//         console.log("cat makes meow sound");
//     }
// }
// let a:animal;
// a=new dog();
// a.sound();
// a=new cat();
// a.sound();


//union
// let n:string|number;
// n="roshini";
// n=0;
// console.log(n);
// //intersaction

// interface User2 {
//     username: string;
//     passcode: number;
// }

// const user2 = {
//     username: "doe",
//     passcode: 3000,
//     email: "user2@test.com"
// } as User2;
// console.log(user2.email);


//creational dp which create objecs/controls the creation of objects

//prototype pattern
// make copy/clone from existing object
//i can clone it and make modification in it
 //object.create

//  const n={
//     name:"ros",
//     age:3
// }
// let c1=Object.create(n);
// let c2=Object.create(n);
// c1.name="anu";
// c2.age=5;
// console.log(c2.age);

//singleton only one object is created

// let settings={
//     color:"dark",
//     theme:"blue"
// }
// let s1=settings;
// let s2=settings;
// s1.color="white";
// console.log(settings);

//factory pattern 
//it is used to create objects without directly using new keyword 


//keyof
// type car={
//     brand:string,
//     year:number
// }
// type carkey=keyof car;
// function getvalue(res:car,res1:carkey){
//     return(res[res1]);
// }
// let res={
//     brand:"bmw",
//     year:2024
// }
// ;
// console.log(getvalue(res,"brand"));


//insance of

// class teacher{
//     teachs(){
//         console.log("eaching");
//     }
// }
// class student{
//     read(){
//     console.log("student is reading");
//     }
// }
// function schoolchoice(school:teacher|student){
//     if(school instanceof teacher){
//         school.teachs();
//     }else{
//         school.read();
//     }
// }
// let t=new teacher();
// let s=new student();
// schoolchoice(t);


//hybrid is a combination of function and object 

// interface types{
//     ():void,
//     message:number
// }

// let res=function greet(){
//     console.log("hybrid0");
// } as types
// res();
// res.message=10;
// console.log(res.message);


