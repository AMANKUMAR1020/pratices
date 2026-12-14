// function checkData() {
//     if (document.form1.threeChar.value.length === 3) {
//       return true;
//     } else {
//       alert(
//         `Enter exactly three characters. ${document.form1.threeChar.value} is not valid.`,
//       );
//       return false;
//     }
//   }
//   checkData();
  

// throw "Error2"; // String type
// throw 42; // Number type
// throw true; // Boolean type
// throw {
//   toString() {
//     return "I'm an object!";
//   },
// };



//try...catch statement
// if (true) {
//     throw new Error("Error message121");
//   }

// function logMyErrors(error) {
//     // Your error handling logic here
//     console.error(error);
//   }
  
//   function getMonthName(mo) {
//     mo--; // Adjust month number for array index (so that 0 = Jan, 11 = Dec)
//     const months = [
//       "Jan", "Feb", "Mar", "Apr", "May", "Jun",
//       "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
//     ];
//     if (months[mo]) {
//       return months[mo];
//     } else {
//       throw new Error("InvalidMonthNo"); // throw keyword is used here
//     }
//   }
  
//   try {
//     // statements to try
//     const myMonth = 9; // Example: Set myMonth to a valid month number
  
//     monthName = getMonthName(myMonth); // function could throw exception
//   } catch (e) {
//     monthName = "unknown1";
//     console.log(logMyErrors(e) + "  unknown1"); // pass exception object to error handler (i.e. your own function)
//   }
  
// function f() {
//     try {
//       console.log(0);
//       throw "bogus";
//     } catch (e) {
//       console.log(1);
//       // This return statement is suspended
//       // until finally block has completed
//       //console.log(2); reachable
//       return true;
//       console.log(2); // not reachable
//     } finally {
//       console.log(3);
//       //console.log(4); reachable
//       return false; // overwrites the previous "return"
//       console.log(4); // not reachable
//     }
//     // "return false" is executed now
//     console.log(5); // not reachable
//   }
//   console.log(f()); // 0, 1, 3, false
  
function ourCodeMakesAMistake(){ return NaN }

function doSomethingErrorProne() {
    if (ourCodeMakesAMistake()) {
      throw new Error("The message");
    } else {
      doSomethingToGetAJavaScriptError();
    }
  }
  
  try {
    doSomethingErrorProne();
  } catch (e) {
    // Now, we actually use `console.error()`
    console.error(e.name); // 'Error'
    console.error(e.message); // 'The message', or a JavaScript error message
  }
  