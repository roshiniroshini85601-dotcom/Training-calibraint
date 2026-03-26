//solid 
//single responsibility principle -> one class provides single job
class student {
    constructor(name) {
        this.name = name;
    }}
class teaching {
    teach() {
        console.log("im teaching");

    }
}
class responsibility {
    principle() {
        console.log("guides teacher");
    }
}
let obj = new student("roshini");
console.log(obj.name);
let obj2 = new teaching();
obj2.teach();

//o for open for extension and closed for modification
// it is like bridge pattern adding new feature should not affect other class

class task1 {
    work() {
        console.log("task1 has to do");
    }
}
class task2 {
    work() {
        console.log("task2 has to do");
    }
}
class project {
    constructor(tasks) {
        this.tasks = tasks;
    }
    do() {
        this.tasks.work()
    }
}
let o = new project(new task1());
o.do();

// liskov principle

class bird {
    fly() {
        console.log("bird is flying");
    }
}
class sparrow extends bird {
    fly() {
        console.log("sparrow is flying");
    }
}
function whole(obj) {
    obj.fly();
}
let c1 = new sparrow();

whole(c1);

//interface segregation -> the client should not be forced to do some job 

// class person{
//     eat(){
//         console.log("person is eating");

//     }
//     work(){
//         console.log("perosn is working");
//     }

// }
// class robot extends person{
//     eat(){
//         throw new Error ("error");
//     }
// }

// let r=new robot();
// r.eat();

//dependency inversion principle

class light {
    on() {
        console.log("turning the light");
    }
}
class swi {
    constructor(name) {
        this.name = name;
    }
    operator() {
        this.name.on();
    }
}
let l = new light();
let ob = new swi(l);
ob.operator();


//DRY Principle -> dont repeat yourself // do not disturb main logic
// i copied 5code from 5different place if i saw bug in one code i have to change it for 5codes.
const price1 = 100;
const tot1 = price1 * (price1 * 0.18);
const price2 = 200;
const tot2 = price2 * (price2 * 0.18);
const price3 = 300;
const tot3 = price1 * (price3 * 0.18);
//if it changes to 20% i have to change it every line.

function sum(price) {
    return price + (price * 0.20);
}
console.log(sum(100));
console.log(sum(200));
console.log(sum(300));



//kiss principle -> keep it simple stupid 
// making things simple not making it complicated 

let arr = [1, 2, 3, 4, 5];
for (let i = 0; i < arr.length; i++) {
    //   console.log(arr[i]);
}

for (let i = 0; i < 5; i++) {
    // console.log(i);   
}

//yagni -> you aren't goonna need it 
//only current requirements-> when login email+password 
// building only what is needed 

// dependency injector means dependancy injected from outside
//without dependency the car will create own engine which becomes tight coupling so we are injecting from outside
class engine{
    move(){
        console.log("car is moving");
    }
}
class car {
    constructor(car) {
        this.car = car;
    }
    work(){
        this.car.move();
    }
}
let out = new car(new engine()); //injected from outside
out.work();


// inheritance vs  CompositionEvent
// inheritance means IS a relationship dos is a animal it cant be changed
// composition means Has a relationshil eg: car has engine engine can be changed in future

class Animal {
  eat() {
    console.log("Eating");
  }
}
class Dog extends Animal {
  bark() {
    console.log("Barking");
  }
}
let d=new Dog();
d.bark();
d.eat();
//composition 
class Teacher {
  teach() {
    console.log("Teaching");
  }
}
class School {
  constructor(teacher) {
    this.teacher = teacher;
  }
startc() {
    this.teacher.teach();
  }
}
const school = new School(new Teacher());
school.startc();


//CQRS-> command  query responsibility Segregation 
//which  separate read operations(query) from write operation(command).
//command is for update create delete and //query is for read
let write=[];
let read=[];
function add(name){
    write.push(name);
}
function copy(){
    read=[...write];
}
function getuser(){
    return read;
}
add("roshini");
copy();
console.log(getuser());

//repositary pattern  
// respositary is a clss which handles database operations separately 
//if business logic communicate with repository to access database
let database = [];

class Repository { //middle layer add data gets data  
  add(name) {
    database.push(name);
  }
  getAll() {
    return database;
  }}

class Service { //busibess logic
  constructor(repository) { //reference of repository
    this.repository = repository;
  }
  register(name) {
    this.repository.add(name);
    console.log("User registered");
  }
  list() {
    return this.repository.getAll();
  }}
const repo = new Repository();
const service = new Service(repo);

service.register("Roshini");
console.log(service.list());

//mvc -> model(data)+view(ui)+controller(logic handler) which separates an application into three parts
//model handles storing,updating ,retrieving data 
//view shows data to user
//controller a middleman receives user input

class model{
    constructor(){
        this.user=[];
    }
    add(name){
        this.user.push(name);
    }
    get(){
        return this.user;
    }
}
class view{
    display(user){
        console.log(user);  
    }
}
class controller{
    constructor(model,view){
    this.model=model;
    this.view=view;
    }
    create(name){
        this.model.add(name);
    }
    displayhere(){
       const ans= this.model.get();
        this.view.display(ans);
    }
}
const mod=new model();
const vie= new view();
const con=new controller(mod,vie);
con.create("roshini")
con.displayhere();


//code of google pay split implemented  usign strategy pattrn
class User {
  constructor(name) {
    this.name = name;
    this.balance = 0;
  }
}
class EqualSplit {
  calculate(total, users) {
    return total / users.length;
  }
}
class Expense {
  constructor(total, paid, users, strategy) {
    this.total = total;
    this.paid = paid;
    this.users = users;
    this.strategy = strategy;
  }

  settle() {
    const share = this.strategy.calculate(this.total, this.users);

    this.users.forEach(user => {
      if (user !== this.paid) {
        user.balance -= share;
        this.paid.balance += share;
      }
    });
  }
}
const roshini = new User("Roshini");
const anu = new User("Anu");
const priya = new User("Priya");

const users = [roshini, anu, priya];
const expense = new Expense(3000, roshini, users, new EqualSplit());
expense.settle();

console.log("Final Balances:");
users.forEach(user => {
  console.log(user.name+ ":" + user.balance);
});