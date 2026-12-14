// // Dates

// let myDate = new Date()
// // console.log(myDate.toString());
// // console.log(myDate.toDateString());
// // console.log(myDate.toLocaleString());
// // console.log(typeof myDate);

// // let myCreatedDate = new Date(2023, 0, 23)
// // let myCreatedDate = new Date(2023, 0, 23, 5, 3)
// // let myCreatedDate = new Date("2023-01-14")
// let myCreatedDate = new Date("01-14-2023")
// // console.log(myCreatedDate.toLocaleString());

// let myTimeStamp = Date.now()

// // console.log(myTimeStamp);
// // console.log(myCreatedDate.getTime());
// // console.log(Math.floor(Date.now()/1000));

// let newDate = new Date()
// console.log(newDate);
// console.log(newDate.getMonth() + 1);
// console.log(newDate.getDay());

// // `${newDate.getDay()} and the time `

// newDate.toLocaleString('default', {
//     weekday: "long",
    
// })











// Dates

//console.log( Math.floor ( Math.random() + 1 ) * 10 *(20 -10))
let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate);

// let myCreatedDate = new Date(2023, 0, 23)
// let myCreatedDate = new Date(2023, 0, 23, 5, 3)
 let myCreatedDate = new Date("2023-01-14")
// let myCreatedDate = new Date("01-14-2023")
// console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now()

//  console.log(myTimeStamp);
//  console.log(myCreatedDate.getTime());
//  console.log(Math.floor(Date.now()/1000));

// var time = new Date();
// console.log(time.getDay(), time.getFullYear(), time.toLocaleString(),"**");

let newDate = new Date()
// console.log(newDate);
// console.log(newDate.toLocaleString());
// console.log(newDate.toLocaleDateString());
// console.log(newDate.toLocaleTimeString());
// console.log(newDate.getMonth() + 1);
// console.log(newDate.getDay());


console.log( `${newDate.getDay()} and the time `)

console.log(newDate.toLocaleString('default', { weekday: "long",}))