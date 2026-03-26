//type inference -> automatically assigns that is number but in function parameters it cannot identify
// let a=6;
// console.log(a);

// function greet(name){
//     console.log(name);
// }greet("roshni");  // it throws error because implicit any is enabled iin function so we have to give parameter name in function


//type annotation
// function greet(a:number,b:number):number{
//     return a+b;
// }
// console.log(greet(2,3));


// type assertions means  telling compiler this is the type  
// it does not convert types it only changes typescripts understanding, not the real value
//two types of assertion using angular bracket<number> using keyword as number

// let a:any=10;
// console.log((a as string).length); //5 no error in any

// let name:any="roshini";
// console.log((<string>name).length);



//direct assertions -> is not allowed it shows error in compile time
// let value = "hello" as number;
// console.log(value);
//double assertions 
// let value = "hello" as unknown as number;
// console.log(value);


// as any
// let value: number = 10;
// let result = (value as any).toUpperCase();
// console.log(result);  // in any it does not show error it disable type safety so not recommended

// let data: unknown = "hello";
// let length = (data as string).length;
// console.log(length);

//as const
// interface u{
//     name:String;
// }
// let obj={
//     name:"roshini"
// }as const;
// obj.name="divya"; // it throws error
// console.log(obj);

//any

// let name:any="roshini";
// console.log(name.length);


// let name:any="roshini";
// console.log(name.toUpperCase());
 // if i change number it throws error so im using unknown instead

 //unknown
//  let name:unknown="roshini";
//  if(typeof name=="string"){
// console.log(name.length);
//  }

//type predicate -> creating function and checking 
// function isstr(name:unknown):name is string{
//     return typeof name=="string";
// }

//  let name:unknown="roshini";
//  if(isstr(name)){
//     console.log(name.length);
//  }


//nullability in js null.length it gives runtime error  
// but in ts it should check and run

// in js it shows error in runtime  but in ts it shows error in compile time
// let a:string|null=null;
// let a:null;
// console.log(a!);  //explicility telling it is not null so no complie errror but there is a runtime time error

// console.log(a!.length); // it is  not null because im telling it explicitly
// function greet(name?:string){ // name?:string is equal to string|undefiend
//     console.log(name);
// }greet("roshi");
// greet();


//  let name: string | null = null;
// if(name){
//  console.log(name.length);
// }

// let a:string=null;
// console.log(a);

