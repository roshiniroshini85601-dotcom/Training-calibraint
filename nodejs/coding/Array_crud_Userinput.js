
import readline from 'readline';  

const rd = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

class data {
    constructor() {
        this.arr = [];
    }
    add(value) {
        this.arr.push(value);
        console.log("added: " + this.arr);
    }
    update(index, value) {
        this.arr[index] = value;
        console.log("updated: " + this.arr);
    }
    delete(index) {
        this.arr.splice(index, 1);
        console.log("deleted: " + this.arr);
    }
    show() {
        console.log(this.arr);
    }
}
const dataobj = new data();

function operations() {
    console.log("\n1.Add");
    console.log("2.Update");
    console.log("3.Delete");
    console.log("4.Show");
    console.log("5.Exit");

    rd.question("enter choice: ", (choice) => {
        if (choice == 1) {
            rd.question('enter value: ', (value) => {
                dataobj.add(value);
                operations();
            })

        }
        else if (choice == 2) {
            rd.question("enter index:", (index) => {
                rd.question("enter new value:", (value) => {
                    dataobj.update(index, value);
                    operations();
                })
            })
        }
        else if (choice == 3) {
            rd.question("enter index:", (index) => {
                dataobj.delete(index);
                operations();
            });
        }
        else if (choice == 4) {

            dataobj.show();
            operations();
        }else if(choice==5) {
            rd.close();
        }
    });
}
operations();