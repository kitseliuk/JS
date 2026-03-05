// let name = "Volodymyr";
// let city = "Liucha";
// city = name;
// console.log(city);
// console.log(`Привіт, ${name}`);

// let a = "1";
// let b = "2sdsd";
// let c = "3.22asas";

// console.log(typeof Number(a));
// console.log(typeof Number.parseInt(b));
// console.log(parseFloat(c));

// console.log((0.1 * 10 + 0.2 * 10) / 10);

// console.log(Math.max(1, 2, 2, 19, 119, 5));
// console.log(Math.random() * (7 - 2) + 2);

// const message = "We are here!";
// console.log(message.length);
// console.log(message.toUpperCase());

// let ob1 = {};
// ob1.name = "Tom";
// ob1.age = 25;
// ob1.city = "Kolomyia";
// console.log(ob1);
// delete ob1.name;
// console.log(ob1);
// ob1["like flowers"] = true;
// console.log(ob1);

// for (let key in ob1) {
//     console.log(key);
//     console.log(ob1["like flowers"]);
// }

// console.log(3 % 2);
// console.log(2 ** 3);
// console.log(3 === 5);
// console.log(3 !== 5);
// console.log(3 !== 3);
// console.log(3 !== "3");
// console.log(3 != "3");
// console.log(3 !== "3" && 3 === 3);
// console.log(5 !== 5 && 3 === 3);

// if (5 + 5 === 25) {
//     console.log("Шляпа!");
// } else {
//     console.log("Ok");
// }

// (2 + 2 === 4) ? console.log("Вже ок!") : console.log("OK!");
// 5 * 5 === 24 ? console.log("+/- Шляпа!") : console.log("Шляпа!");

// if (5 + 5 === 25) {
//     console.log("Шляпа!");
// } else if (5 + 5 === 26) {
//     console.log("Ok");
// } else {
//     console.log("NOk");
// }

// let bNumber = 5;

// switch (bNumber) {
//     case 0:
//         console.log("Шляпа!");
//         break;
//     case 5:
//         console.log("Вже ок!");
//         break;
// }
// 
// const inpNumber = document.querySelector('input[name="number"]');
// const btNumber = document.querySelector('button[name="send"]');

// const calcFunction = (value) => {
//     let mult = Number(value) * 3;
//     return mult;
// };

// const calcInput = (value) => {
//     let mult = String(Number(value) + 3);
//     return mult;
// };

// btNumber.addEventListener("click", () => inpNumber.value = calcFunction(inpNumber.value));
// inpNumber.addEventListener("click", () => inpNumber.value = calcInput(inpNumber.value));
//

// class CircleBox {
//     constructor(selector) {
//         this.$el = document.querySelector(selector);
//     }

//     show() {
//         this.$el.style.display = "block";
//     }

//     hide() {
//         this.$el.style.display = "none";
//     }
// };

// class CircleItem extends CircleBox {
//     constructor(options) {
//         super(options.selector);
//         this.$el.style.width = options.size + "px";
//         this.$el.style.height = options.size + "px";
//         this.$el.style.borderRadius = "50%";
//         this.$el.style.background = options.color;
//     }
// };

// const CircleRed = new CircleItem({
//     selector: ".circleRed",
//     color: "red",
//     size: 50,
// });

// const CircleGreen = new CircleItem({
//     selector: ".circleGreen",
//     color: "green",
//     size: 80,
// });

// const CircleYellow = new CircleItem({
//     selector: ".circleYellow",
//     color: "yellow",
//     size: 30,
// });

// function Car(name, color) {
//     this.name = name;
//     this.color = color;
// }

// Car.prototype.message = function () {
//     console.log(`${this.name} is ${this.color} color`);
// }

// Car.prototype.start = function () {
//     console.log(`${this.name} is started!`)
// }

// const BMW = new Car("BMW", "red");
// const Skoda = new Car("Skoda", "blue");
// BMW.message();
// BMW.start();
// Skoda.message();
// Skoda.start();
//

let message = {
    messageHello() {
        console.log(`Hello, ${this.name}`);
    },

    messageBye() {
        console.log(`Bye, ${this.name}`);
    }
}

class User {
    constructor(name) {
        this.name = name;
    }
}

Object.assign(User.prototype, message);

new User("Іван").messageHello();