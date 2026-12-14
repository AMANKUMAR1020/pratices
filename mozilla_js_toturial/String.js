// let hello = "Hello, World!";
// const helloLength = hello.length;
// hello[0] = "L"; // This has no effect, because strings are immutable
// console.log(hello[0]); // This returns "H"

// hello = "Yammy"
// console.log(hello[0]);


// const sentence = 'The quick brown fox jumps over the lazy dog. fox';

// const index = 4;
// console.log(`The character at index ${index} is ${sentence.charAt(index)}`);
// Expected output: "The character at index 4 is q"
// let str =  new String('fox');
// let sestr = sentence.indexOf(str);
// console.log(`"${str}" ${sestr}`);
// console.log(`"${str}" ${sentence.indexOf(sestr,str+1)}`);

// const str = 'The quick brown fox jumps over the lazy dog.';
// console.log(str.slice(31));// Expected output: "the lazy dog."
// console.log(str.slice(4, 19));// Expected output: "quick brown fox"
// console.log(str.slice(-4));// Expected output: "dog."
// console.log(str.slice(-9, -5));// Expected output: "lazy"

// const paragraph = 'The quick brown fox jumps over the lazy dog. It barked.';
// const regex = /[A-Z]/g;
// const found = paragraph.match(regex);
// console.log(found);
// // Expected output: Array ["T", "I"]

// const regexp = /t(e)(st(\d?))/g;
// const str = 'test1test2';

// const array = [...str.matchAll(regexp)];

// console.log(array[0]);
// // Expected output: Array ["test1", "e", "st1", "1"]

// console.log(array[1]);
// // Expected output: Array ["test2", "e", "st2", "2"]

// let str1 = new String('Youtube')
// let x = str1.includes('u');
// console.log(x);
// console.log(str1.slice(-1,-3));
// console.log(str1.slice(1,3));
// console.log(str1.split());

// let str2 = new String('tumblr')
// console.log(str2.localeCompare(str1))


// const str = 'The quick are  brown fox are jumps over the are lazy dog.';
// let s = /the/
// x = str.match(s);
// console.log(x)

// s = /the/g
// x = str.match(s);
// console.log(x)

// s = /the/gi
// x = str.match(s);
// console.log(x)


const csLewisRepeat = "We We are are";
const repeatRegex = /(\w+)\s\1/g;
console.log(csLewisRepeat.match(repeatRegex));

repeatRegex = /(\w+)/g;
console.log(csLewisRepeat.match(repeatRegex));
// repeatRegex = /\w+\s\1/;
// console.log(csLewisRepeat.match(repeatRegex));
// repeatRegex = /(\w+)\s\1/g;
// console.log(csLewisRepeat.match(repeatRegex));