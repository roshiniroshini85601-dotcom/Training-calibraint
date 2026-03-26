// creational pattern => how object is created  

// 1.singleton => only one object is created for the class if we try creating many objects it points to same object
class singleton{
    constructor(name){
        if(singleton.available){
            return singleton.available;
        }
        this.name= name ;
        singleton.available=this;

    }}
    const p1=new singleton("roshini");
    const p2=new singleton("kanmani");
    console.log(p1.name);
    console.log(p2.name);
    console.log(p1==p2);
    

//2.  factory patter-> instead of creating many objects we create one function that will create object and return

function factory(role){
    if(role=="admin"){
        return{
            access:"full access",
            pass:123
        }
    }
    if(role=="user"){
        return{
            access:"no access",
            pass:321
        }
    }
}
let f1=factory("admin");
let f2=factory("user");  
console.log(f1);
console.log(f2);

// 3.abstract factory->  creates group of  related objects

 function lighttheme(){
    return{
        color:"blue",
        Text:"bluet"
    };
 }
function darktheme(){
     return{
        color:"white",
        Text:"whitet"
    };
}
function main(type){
    if(type=="lighttheme"){
        return lighttheme();
    }else{
        return darktheme();
    }
}
console.log(main(darktheme));

//4. builder pattern-> if object has many properties it is hard to pass all values so builder pattern makes object to execute step by step
//person details

class startbuilder{
    constructor(name){
        this.details={
            name:name
        };
    }
    setage(age){
        this.details.age=age;
        return this; //this return this tells to call next method
    }
    setphnum(ph){
        this.details.ph=ph;
        return this;
    }
    execute(){
        return this.details;
    }
}
let obj=new startbuilder("Roshini")
        .setage(21)
        .setphnum(9361011422)
        .execute();

        console.log(obj);
        
// 5. prototype pattern-> i can make a copy of the object using that temple  ill  create many object using it 

let person = {
    name: "default name",
    age: 0
};
let copy1 = Object.create(person);
copy1.name = "roshini";
copy1.age = 12;

let copy2 = Object.create(person);
copy2.name = "kanmani";
copy2.age = 20;
console.log(copy1);
console.log(copy2);


//6.lazy loading ->creating an object only when it is needed

let user=null;
function laze(){
    if(user===null){
        console.log("created");
        user={
            name:"roshini",
        }
    }
    return user;
}
console.log("going to create");
laze();



