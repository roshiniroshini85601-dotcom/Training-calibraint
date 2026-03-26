// behavioral pattern controls how object behave and talk to each other
//observe pattern-> one object notifies multiple objects when something is changed
//eg.you-tube when one uploads video subcribers get notification
var Subject = /** @class */ (function () {
    function Subject() {
    }
    Subject.prototype.subscribe = function (observe) {
        this.observer = observe;
    };
    Subject.prototype.changestate = function (member) {
        this.observer.update(member);
    };
    return Subject;
}());
var Observer = /** @class */ (function () {
    function Observer() {
    }
    Observer.prototype.update = function (message) {
        console.log(message);
    };
    return Observer;
}());
var subject = new Subject();
var observer = new Observer();
subject.subscribe(observer);
subject.changestate("Hello World");
//strategy pattern ->change behavior of an object at runtime
//eg:payment system -> credit,upi,etc so here payment process is same but method is different
var Credit = /** @class */ (function () {
    function Credit() {
    }
    Credit.prototype.pay = function (amount) {
        console.log(amount + " using Credit");
    };
    return Credit;
}());
var UPI = /** @class */ (function () {
    function UPI() {
    }
    UPI.prototype.pay = function (amount) {
        console.log(amount + " using UPI");
    };
    return UPI;
}());
var Payment = /** @class */ (function () {
    function Payment(strategy) {
        this.strategy = strategy;
    }
    Payment.prototype.makePay = function (amount) {
        this.strategy.pay(amount);
    };
    return Payment;
}());
var stra = new Payment(new Credit());
stra.makePay(5000);
var stra2 = new Payment(new UPI());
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
var numbers = /** @class */ (function () {
    function numbers() {
        this.data = [10, 20, 30];
        this.index = 0;
    }
    numbers.prototype.next = function () {
        if (this.index < this.data.length) {
            return this.data[this.index++];
        }
        return null;
    };
    return numbers;
}());
var nums = new numbers();
var value = nums.next();
while (value != null) {
    console.log(value);
    value = nums.next();
}
//5. state pattern -> same object(state) have different states and the bahviour changes based on state
//eg traffic light based on state it bahves differenetly
var Onstate = /** @class */ (function () {
    function Onstate() {
    }
    Onstate.prototype.behavior = function () {
        console.log("turn on light");
    };
    return Onstate;
}());
var Offstate = /** @class */ (function () {
    function Offstate() {
    }
    Offstate.prototype.behavior = function () {
        console.log("turn off light");
    };
    return Offstate;
}());
var Mainstate = /** @class */ (function () {
    function Mainstate(state) {
        this.state = state;
    }
    Mainstate.prototype.setState = function (state) {
        this.state = state;
    }; // it is used to change the state 
    Mainstate.prototype.work = function () {
        this.state.behavior();
    };
    return Mainstate;
}());
var ans = new Mainstate(new Onstate());
ans.work();
ans.setState(new Offstate());
ans.work();
//6. MEdiator pattern -> control communication between multiple objects using  a central  object
var chat = /** @class */ (function () {
    function chat() {
    }
    chat.prototype.send = function (message, user) {
        console.log(user.name + ": " + message);
    };
    return chat;
}());
var User = /** @class */ (function () {
    function User(name, room) {
        this.name = name;
        this.room = room;
    }
    User.prototype.send = function (message) {
        this.room.send(message, this);
    };
    return User;
}());
var room = new chat();
var user1 = new User("Roshini", room);
var user2 = new User("kanmani", room);
user1.send("Hello");
user2.send("Hi");
//7. memento patter -> save and restore state
//8. visitor pattern -> add new operation without changing class
var product = /** @class */ (function () {
    function product(price) {
        this.price = price;
    }
    product.prototype.add = function (visitor) {
        visitor.visit(this);
    };
    return product;
}());
var newvisitor = /** @class */ (function () {
    function newvisitor() {
    }
    newvisitor.prototype.visit = function (pro) {
        console.log(pro.price + 100);
    };
    return newvisitor;
}());
var p = new product(1000);
p.add(new newvisitor());
