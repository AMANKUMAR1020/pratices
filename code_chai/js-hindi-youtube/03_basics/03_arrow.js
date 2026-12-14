// const user = {
//     username: "hitesh",
//     price: 999,

//     welcomeMessage: function() {
//         console.log(`${this.username} , welcome to website`);
//         console.log(this);
//     }

// }

// // user.welcomeMessage()
// // user.username = "sam"
// // user.welcomeMessage()

// // console.log(this);

// // function chai(){
// //     let username = "hitesh"
// //     console.log(this.username);
// // }

// // chai()

// // const chai = function () {
// //     let username = "hitesh"
// //     console.log(this.username);
// // }

// const chai =  () => {
//     let username = "hitesh"
//     console.log(this);
// }


// // chai()

// // const addTwo = (num1, num2) => {
// //     return num1 + num2
// // }

// // const addTwo = (num1, num2) =>  num1 + num2

// // const addTwo = (num1, num2) => ( num1 + num2 )

// const addTwo = (num1, num2) => ({username: "hitesh"})


// console.log(addTwo(3, 4))


// // const myArray = [2, 5, 3, 7, 8]

// // myArray.forEach()













const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this);
    }
}

// function fun(num){
//     return num.first + num.second;
// }
// console.log(fun({first:1,second:2}));

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);

// function chai(name){
//     let username = "hitesh"
//     console.log(this.username);
//     console.log(name.username);
// }
// chai({username:'shyam'})

// const chai = function () {
//     let username = "hitesh"
//     console.log(this.username);
// }
// chai();

// const chai =  () => {
//     let username = "hitesh"
//     console.log(this.username);
//     console.log(this);
// }
// chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }


const addTwo = (num1, num2) =>  num1 + num2
// const addTwo = (num1, num2) => ( num1 + num2 )
// const addTwo = (num1, num2) => ({username: "hitesh"})

console.log(addTwo(3, 4))


// const myArray = [2, 5, 3, 7, 8]
// myArray.forEach((element) => {
//     console.log(element);
//   });