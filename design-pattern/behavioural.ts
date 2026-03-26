// behavioral pattern controls how object behave and talk to each other

//observe pattern-> one object notifies multiple objects when something is changed
//eg.you-tube when one uploads video subcribers get notification

class Subject {
  private observer: any;
  subscribe(observe: any) {
    this.observer = observe
  }
  changestate(member: string) {
    this.observer.update(member);
  }
}
class Observer {
  update(message: String) {
    console.log(message);
  }
}
const subject = new Subject();
const observer = new Observer();

subject.subscribe(observer);
subject.changestate("Hello World");

//strategy pattern ->change behavior of an object at runtime
//eg:payment system -> credit,upi,etc so here payment process is same but method is different
class Credit {
  pay(amount: number): void {
    console.log(amount + " using Credit");
  }
}

class UPI {
  pay(amount: number): void {
    console.log(amount + " using UPI");
  }
}

class Payment {
  private strategy: {
    pay(amount: number): void
  };

  constructor(strategy: { pay(amount: number): void }) {
    this.strategy = strategy;
  }

  makePay(amount: number): void {
    this.strategy.pay(amount);
  }
}
let stra = new Payment(new Credit());
stra.makePay(5000);

let stra2 = new Payment(new UPI());
stra2.makePay(2000);

//3. command pattern -> wrap method inside a class  execute when it is needed eg:tv remote buttona
//  class Reallight{
//   turnOn():void{
//     console.log("turn on the light");
//   }
//  }
//  class Commandlight{
//   private light:Reallight;
//   constructor(light:Reallight){
//   }
//   execute():void{
//     this.light.turnOn();
//  }}
//  let out1=new Reallight();
//  let out2=new Commandlight(out1);
//  out2.execute();
//  //this is throwing error 


//4. iterator pattern design
// accessing each element of a collection one by one without exposing the internal structure

class numbers {
  private data = [10, 20, 30];
  private index = 0;

  next(): number | null {
    if (this.index < this.data.length) {
      return this.data[this.index++];
    }
    return null;
  }
}
const nums = new numbers();
let value = nums.next();
while (value != null) {
  console.log(value);
  value = nums.next();
}


//5. state pattern -> same object(state) have different states and the bahviour changes based on state
//eg traffic light based on state it bahves differenetly

class Onstate {
  behavior() {
    console.log("turn on light");
  }
}

class Offstate {
  behavior() {
    console.log("turn off light");
  }
}

class Mainstate {
  private state: any;

  constructor(state: any) {
    this.state = state;
  }

  setState(state: any) {
    this.state = state;
  } // it is used to change the state 

  work() {
    this.state.behavior();
  }
}

let ans = new Mainstate(new Onstate());
ans.work();

ans.setState(new Offstate());
ans.work();

//6. MEdiator pattern -> control communication between multiple objects using  a central  object

class chat {
  send(message: string, user: Users) {
    console.log(user.name + ": " + message);
  }
}
class Users {
  public name: string;
  private room: chat;
  constructor(name: string, room: chat) {
    this.name = name;
    this.room = room;
  }
  send(message: string) {
    this.room.send(message, this);
  }
}
const room = new chat();

const user1 = new Users("Roshini", room);
const user2 = new Users("kanmani", room);
user1.send("Hello");
user2.send("Hi");

//7. memento patter -> save and restore state

class memento{
  private content:string;
    constructor(){
      this.content="";
    }
    setcontent(text:string):void{
      this.content =text;
    }
    getcontent():string{
      return this.content;
    }
    save():string{
      return this.content; 
    }
    restore(savedone:string):void{
      this.content=savedone;
    }
}
let m=new memento();
m.setcontent("hello");
const saved=m.save();
m.setcontent("hello world");
console.log(m.getcontent());
m.restore(saved);
console.log(m.getcontent());


//8. visitor pattern -> add new operation without changing class

class product {
  public price: number;
  constructor(price: number) {
    this.price = price
  }
  add(visitor: any) {
    visitor.visit(this);
  }
}
class newvisitor {
  visit(pro: product) {
    console.log(pro.price + 100);
  }
}
const pro = new product(1000);
pro.add(new newvisitor());
