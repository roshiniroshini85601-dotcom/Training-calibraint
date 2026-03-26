//generic is a special type it decides data type based on the user input
//rather by giving more function with different return type can give generic type 

// function greet<T>(value:T):void{
//     console.log(value);
// }
// greet("string");
// greet(4);
// greet(true);



//generic constraint
// interface len{
//     length:number;
// }

// function add<T extends len>(a:T):number{
//     return a.length;
// }
// console.log(add("roshini"));



//generic in classes

// class person<T>{
//     name:T;
//     constructor(name:T){
//         this.name=name;
//     }
//     getname():T{
//         return this.name;
//     }
// }
// let obj=new person("roshini");
// console.log(obj.getname());


//utilitiy types
//partial-> optional
// type User = {
//   name: string;
//   age: number;
//   email: string;
// };
// let user: Partial<User> = {
//   name: "Roshini"
// };

// console.log(user);
//omit->particular value omitted

//pick->particular value
// type User = {
//   name: string;
//   age: number;
//   email: string;
// };
// type UserNameAge = Pick<User, "name">;

// let user: UserNameAge = {
//   name: "Roshini",
//   age: 21
// };
//required->compulsory
//readonly-> only read
//
// interface User{
//  name:string;
//  age:number;
// }
// let obj:Required<User>={
//     age:7,
//     name:"ros"
// }


//Record stores key values key-> string value->object

// interface user{
//     name:string,
//     age:number
// }
// type kv=Record<string,user>;

// let obj:kv={
//     user1:{name:"roshini",age:8}
// }
// console.log(obj);

//exclude from type

// type s="a"|"b"|"c";
// type m=Exclude<s,"c">;
// let obj:m="b";
// console.log(obj);

//non nullable  -> if i give null it shows error

// type x=string|null|undefined;
// type xx=NonNullable<x>;
// let obj:xx="roshini";
// console.log(obj);


//return type -> the object return type should be same as the function return ype
// function greet(){
//     return 25;
// }
// type x=ReturnType<typeof greet>;
// let user:x=6;
// console.log(user);


