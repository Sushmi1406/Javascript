// const accid=1234
// let name='sushmita patel'
// var place="bhopal"
// console.table([accid,name,place])
// branch="cse"

//  accid=567      
/* cant assign to a constant variable due to
   block scope and function scope
*/
// branch ="it"
// name="sanjana"
// console.table([accid,name,place,branch])
/* this is for showing all info in one irrespecting
writing in single single console.log () */


//  let str ="sushmita patel";
//  console.log(str.includes("patel"))
//  // just like .contain in java

//  // to make array of the strings, present in the string 
//  console.log(str.split(" "));






 /************    number and Math    ***********/
 const balance=400;
 console.log(typeof(balance));
 //and for explicity convert into number
 const nbalance=new Number(balance);
 /* for making no fixed means ,if it is double round of it in 2 
  x=400, after fied it become 400.0
  */
 console.log(balance.toFixed(2));
 console.log(balance.toPrecision(3));
//give precisoin value of that length

const hundred=1000000;
//to make it readble we use  ,it show like 10,00,000
console.log(hundred.toLocaleString("en-IN"))




/*****************    math    ***************/
console.log(Math.abs(-4))
/* math.abs()   ,for male absolute value
ex -5 -> 5
*/ 
console.log(Math.round(4.7))
/* math.round(no)= to round of the no
like this have 2 more method
 1.  .ceil()= for taking more then that if 
it slightly grater ex  4.2-> 5 or 4.9->5
2.  .floor()= take lower value
ex 4.2->4 or 4.9 -> 4 */
console.log(Math.random())
// always give random no btw  0 and 1

//if we want a random no in range 
const max=20;
const min =10;
console.log(Math.floor((Math.random()*(max-min+1))+min))
// formula have to remember