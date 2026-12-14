
// const mySet = new Set();
// mySet.add(1);
// mySet.add("some text");
// mySet.add("foo");

// mySet.has(1); // true
// mySet.delete("foo");
// mySet.size; // 2

// for (const item of mySet) {
//   console.log(item);
// }
// // 1
// // "some text"

// const a = Array.from(mySet)
// console.log(a);



// const obj = {
//     property1: "value1", // property name may be an identifier
//     oct: 0o200,
//     //0o200: 11,//it is wrong // or a number
//     "property n": "value3", // or a string
//     a:'',
//     b:'b',
//     c:{d:'d',e:'e'}
//   };
//   console.log(obj.a)
//   console.log(obj.oct)
// //  console.log(obj.0o2)//ReferenceError: A is not defined
//   console.log(obj.b)
//   console.log(obj.c.d)

//   obj.c.d = 'kelly'
//   console.log( 'typeof(obj.c.d) '+typeof(obj.c.d) +`${obj.c.d } obj.c.d`)

//   obj.c.d = 786
//   console.log( 'typeof(obj.c.d) '+typeof(obj.c.d) +`${obj.c.d } obj.c.d`)

const myObj = {};
const str = "myString";
const rand = Math.random();
const anotherObj = {};

// Create additional properties on myObj
myObj.type = "Dot syntax for a key named type";
myObj["date created"] = "This key has a space";
myObj[str] = "This key is in variable str";
myObj[rand] = "A random number is the key here";
myObj[anotherObj] = "This key is object anotherObj";
myObj[""] = "This key is an empty string";

//console.log(myObj);
//console.log(myObj.myString); // 'This key is in variable str'
//console.log(myObj.type);//Dot syntax for a key named type
//console.log(myObj.rand); // undefined
console.log(myObj[rand]);
console.log(myObj["date created"]);