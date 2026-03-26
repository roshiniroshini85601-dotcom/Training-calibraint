//interface
// interface user{
//     name:string,
//     age:number
// }
// let User:user={
//     name:"roshini",
//     age:9
// };
// console.log(User);


// interface User{
//     add(a:number,b:number):number;
// }
// let user:User={add(a ,b){
//     return a+b ;
// }
// }
// console.log(user.add(2,3));

// type aliase is nothing a name given to the type

//optional properties

// interface user{
//     name:string,
//     age?:number
// }
// let User:user={
//     name:"roshini",
// };
// console.log(User);

//readonly

// interface user{
//     name:string,
//     readonly age:number
// }
// let User:user={
//     name:"roshini",
//     age:9
// };
// User.age=90; //throws error because it is readonly
// console.log(User);


//index signature -> we can dynamically add properties in objects using index signature 

// interface user{
//     [key:string]:string
// }
// let u:user={
//     name:"roshini",
//     age:"19"
// }
// console.log(u);

// interface user{
//    num1:number,
//    num2:boolean,
//     [key:string]:string|number|boolean
// }
// let u:user={
//     num1:23,
//     num2:true,
//     name:"roshini",
//     age:"19"
// }
// console.log(u);


//string literal type -> accept only specified type 

// type role="up"|"down"|"left"|"right";
// interface person{
//     name:string;
//     dir:role;
// }
// let user:person={
//     name:"rosh",
//     dir:"up"
// }
// console.log(user);

//extending interface

// interface user{
//     name:string,
//     age:number
// }
// interface user{
//     place:string
// }
// let obj:user={
//     name:"r",
//     age:9,
//     place:"vel"
// }
// console.log(obj);


//intersaction types

// type a={
//     name:string
// }
// type b={
//     age:number
// }
// type ab=a&b;
// let obj:ab={
//     name:"r",
//     age:9,
// }
// console.log(obj);

//merging is only in interface it does not support union



//access modifiers in class
// in public everywhere the name is accessed 
//in private only accessible in the  given class
// in protected it can be acesses in class and subclass
// class animal{
//     protected name:string;
//     constructor(name:string){
//         this.name=name;
//     }
//     walk():void{
//         console.log(this.name+""+"is walking");
//     }
// }
// class dog extends animal{
//     eat():void{
//         console.log(this.name+" eats")
//     }
// }
// let obj=new dog("lion");
// obj.eat();


//abstract class is a class that can not be instantiated(cant create object) it act as an base class for another class

// abstract class animal{
//     name:string;
//     constructor(name:string){
//         this.name=name;
//     }
// }
// let obj=new animal("dog"); //error cannot create object for the astract class


//abstract method is a method declared in the abstract class but it is not implemented implementation happens in child class
//  abstract class animal{
//         name:string;
//     constructor(name:string){
//         this.name=name;
//     }
//     abstract eat():void;
//  }
// class dog extends animal{
//     eat(){
//         console.log(this.name+" is eating");   
//     }
// }
// let obj=new dog("puppy");
// obj.eat();


//instance members  -> object of the class

// class Person {
//   name: string;

//   constructor(name: string) {
//     this.name = name;
//   }
// }
// let p1 = new Person("Roshini");
// let p2 = new Person("lipiga");

// console.log(p1.name);
// console.log(p2.name); //each object as different value

//static members -> belongs to class itself not objects --keyword static
//when data is common to all objects use static
// value shared by all objects 
//accessed by classname

// class person{
//     name:string;
//     static count=0;
//     constructor(name:string){
//         this.name=name
//         person.count++;
//     }
// }
// let u1=new person("roshini");
// let u2=new person("lipiga");
// let u3=new person("kan");
// console.log(person.count);


//method overriding ->same method name but different behaviour

// class Animal {
//   sound() {
//     console.log("Animal makes sound");
//   }
// }
// class Dog extends Animal {
//   sound() {
//     super.sound();//if i need parent behaviour also i use super
//     console.log("Dog barks");
//   }
// }

// let d = new Dog();
// d.sound();