// const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// // const newNums = myNumers.map( (num) => { return num + 10})

// const newNums = myNumers
//             .map((num) => num * 10 )
//             .map( (num) => num + 1)
//             .filter( (num) => num >= 40)

// console.log(newNums);



const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums = myNumers.map( (num) => { return num + 10})
// const newNums = myNumers.map( (num) => {num + 1})
// const newNums = myNumers.map( (num) => {return num + 1})
// const newNums = myNumers.map( (num) => (num + 1))
// const newNums = myNumers.map( (num) => num + 1)
// console.log(newNums)

// const newNums = myNumers
//             .map((num) => num * 10 )
//             .map( (num) => num + 1)
//            .filter( (num) => num >= 40)
// const newNums = myNumers
//             .map( (num) => num + 1)
//             .map((num) => num * 10 )
//            .filter( (num) => num >= 40)


// const red = myNumers.reduce((num,ans)=>{
//     return num + ans
// },0)
const red = myNumers.reduce((num,ans)=>(num + ans),0);
console.log(red);


// console.log(newNums);