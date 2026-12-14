// const fetchData = () => {
//     return new Promise((resolve, reject) => {
//       // Simulating an asynchronous operation
//       setTimeout(() => {
//         const data = { name: 'John', age: 30 };
//         // Resolve the promise with the data
//         resolve(data);
//         // Reject the promise with an error
//         // reject(new Error('Failed to fetch data'));
//       }, 2000);
//     });
//   };
  
//   fetchData().then((data) => {console.log('Data:', data);
//     }).catch((error) => {console.error('Error:', error);});
  
// setTimeout(() => {
//     console.log('This code will be executed after 2000 milliseconds (2 seconds)');
//   }, 2000);
  
// let counter = 0;
// const intervalId = setInterval(() => {
//   console.log('Counter:', counter);
//   counter++;
//   if (counter === 5) {
//     clearInterval(intervalId); // Stop the interval after 5 iterations
//   }}, 1000);



// const listOfIngredients = [];

// doSomething()
//   .then((url) =>
//     fetch(url)
//       .then((res) => res.json())
//       .then((data) => {
//         listOfIngredients.push(data);
//       }),
//   )
//   .then(() => {
//     console.log(listOfIngredients);
//   });

// // OR

// doSomething()
//   .then((url) => fetch(url))
//   .then((res) => res.json())
//   .then((data) => {
//     listOfIngredients.push(data);
//   })
//   .then(() => {
//     console.log(listOfIngredients);
//   });


// doSomething()
// .then(function (result) {
// // If using a full function expression: return the promise
// return doSomethingElse(result);
// })
// // If using arrow functions: omit the braces and implicitly return the result
// .then((newResult) => doThirdThing(newResult))
// // Even if the previous chained promise returns a result, the next one
// // doesn't necessarily have to use it. You can pass a handler that doesn't
// // consume any result.
// .then((/* result ignored */) => doFourthThing())
// // Always end the promise chain with a catch handler to avoid any
// // unhandled rejections!
// .catch((error) => console.error(error));


// const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// wait(2 * 1000)
//   .then(() => saySomething("10 seconds"))
//   .catch((e) => {
//     console.error(e.name)
//   });


//Promise.all()
// function func1(){
//   return 'func1'
// }
// function func2(){
//   return 'func2'
// }
// function func3(){
//   return 'func3'
// }
// Promise.all([func1(), func2(), func3()]).then(([result1, result2, result3]) => {
//   console.log(`${result1}  ${result2} ${result3}`)
// });


// function doSomething(){return 'doSomething'}
// function doSomethingElse(x){return `${x}1 doSomethingElse`}
// function doThirdThing(x){return `${x}1 doThirdThing`}

// async function foo() {
//   try {
//     const result = await doSomething();
//     const newResult = await doSomethingElse(result);
//     const finalResult = await doThirdThing(newResult);
//     console.log(`Got the final result: ${finalResult}`);
//   } catch (error) {
//     failureCallback(error);
//   }
// }
// foo();


// process.on("unhandledRejection", (reason, promise) => {
//   // Add code here to examine the "promise" and "reason" values
// });


//Promise.allSettled()
// const promise1 = Promise.resolve(3);
// const promise2 = new Promise((resolve, reject) => setTimeout(reject, 100, 'foo'));
// const promises = [promise1, promise2];
// Promise.allSettled(promises).then((results) => results.forEach((result) => console.log(result.status)));
//or
// const promise1 = Promise.resolve(3);
// const promise2 = new Promise((resolve, reject) => setTimeout(resolve, 100, 'foo'));
// const promises = [promise1, promise2];
// Promise.allSettled(promises).then((results) => results.forEach((result) => console.log(result.status)));


//Promise.any()
// const promise1 = Promise.reject(0);
// const promise2 = new Promise((resolve,reject) => setTimeout(reject, 100, 'quick'));
// const promise3 = new Promise((resolve) => setTimeout(resolve, 500, 'slow'));
// const promises = [promise1, promise2, promise3];

// Promise.any(promises).then((value) => console.log(value));



// const applyAsync = (acc, val) => acc.then(val);
// const composeAsync = (...funcs) =>
//  (x) =>  funcs.reduce(applyAsync, Promise.resolve(x));
// console.log(composeAsync);

// Promise.resolve().then(() => console.log(2));
// console.log(1);
// // Logs: 1, 2

// const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// wait(0).then(() => console.log(4));
// Promise.resolve()
//   .then(() => console.log(2))
//   .then(() => console.log(3));
// console.log(1); // 1, 2, 3, 4


//Promise callbacks are handled as a microtask whereas setTimeout() callbacks are handled as task queues.
// const promise = new Promise((resolve, reject) => {
//   console.log("Promise callback");
//   resolve();
// }).then((result) => {
//   console.log("Promise callback (.then)");
// });

// setTimeout(() => {
//   console.log("event-loop cycle: Promise (fulfilled)", promise);
// }, 0);

// console.log("Promise (pending)", promise);
