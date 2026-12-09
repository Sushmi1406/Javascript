//  In js ,here array was like list 
// can be mutable ,of any datatype 

/* In shallow copy ->same reference is shared 
means chandge happen in original ,
But not in deep copy  ,change not occur in original*/

// here array use shallow copy 

// array declaration
const myarr=[1,2,3,4,,"sushmi",true] // like list
const arr=new Array(1,2,3,4,5);
// console.log(arr);

//array method
arr.push(8);
arr.push(10)
arr.pop() // remove last element
// console.log(arr);

arr.unshift(9);
//this add the value to the start of array
///simply it shift all the value 

// method of array
// console.log(arr.includes(9)); // include check its presence and give boolean ans
// const newarr=arr.join() ;//it convert the array into string
// console.log(newarr);

const myn1=[1,2,3,4,5];
console.log(myn1.slice(1,4));
console.log(myn1);
console.log(myn1.splice(1,3));
console.log(myn1);

/** imp thig to note 
 * 1. slice =give that substring but no change in original array occure
 * 2.splice= also give the substring but remove the element from original 
 * ex oriarr=[1,2,3,4,5]
 * splice=[1,2,3],oriaarr=[4,5]
 */