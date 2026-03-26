//1. adapter -> if two things are not matching adapter will act as a converter

class oldmachine{
    work(text){
        console.log("old machine work");   
    }
}
//if i need too add workstatus in oldmachine here workstatus makes the code to run work

class newmachine{
    constructor(oldmachine){
        this.oldmachine=oldmachine;
    }
    workstatus(text){
        this.oldmachine.work(text);
    }
}
let a1=new oldmachine();
let a2= new newmachine(a1);
a2.workstatus("completed");

//2. decorator patter is used to add extra fetures to object without chaning the original class

class pizza{
    cost(){
        return 100;
    }
}
class cheese{
    constructor(pizza){
        this.pizza=pizza;
    }
    cost(){
        return this.pizza.cost()+20;
    }
}
class sauce{
    constructor(pizza){
        this.pizza=pizza;
    }
    cost(){
        return this.pizza.cost()+10;
    }
}
let p1=new pizza();
let c1=new cheese(p1);
let s1=new sauce(c1);
console.log(c1.cost());
console.log(s1.cost());

//3. facade hides complex things like internall process
//instead of calling separetely we stored it in a function and calling whole
class cpu{
    start(){
        console.log("cpu is starting");
    }
}
class ram{
    check(){
        console.log("ram is checking");
    }
}
class computer{
    load(){
        console.log("computer is loading");
        
    }
}
 class fullimple{
    constructor(){
        this.cpu=new cpu();
        this.ram=new ram();
        this.computer=new computer();
    }
    entire(){
        this.cpu.start();
        this.ram.check();
        this.computer.load();
    }

 }
 let facade= new fullimple();
 facade.entire();

 //4. composite pattern -> treating single object and group of object in same way
 
 class player{
    show(){
        console.log("im a single player");
        
    }
 }
 class team{
    constructor(){
        this.members=[];
    }
    add(newplayer){
        this.members.push(newplayer);
    }
    show(){
        this.members.forEach(m=>m.show());
    }
 }
 let p=new player();
 let t=new team();
 t.add(p);
 t.add(new player());
 p.show();
 t.show();

 //5. proxy -> provides a middle object that controls access to another object 


 class student{
    read(){
        console.log("reading");
    }
 }
class studentproxy{
    constructor(student){
        this.student=student;
    }
    real(value){
        if(value){
            this.student.read();
        }else{
            console.log("access denied");
            
        }
    }
}
 let s=new student();
 let proxy=new studentproxy(s);
proxy.real(true);
proxy.real(false);

//bridge pattern -> it separates abstraction from implementation  here abstraction is  circle and the implementation is color  
// if we want to add color we dont need to change circle just add let y=new circle(new yes());

class red{
    apply(){
        console.log("my color is red");
        
    }
}
class blue{
    apply(){
        console.log("my color is blue");
        
    }
}
class circle{
    constructor(color){
        this.color=color;
    }
    draw(){
        this.color.apply();
    }
}
let r=new circle(new red());
let b= new circle(new blue());
r.draw();
b.draw();
