// const arr=[1,2,3,4,5];
// const arr2=[6,7,8];
// // console.log(arr.push(arr2));
// //return first pushes element
// //push => push the whole array in the array ;to avod this

// console.log(arr.concat(arr2));
// //this also merge alement into given array
// //or
// //this merge both array  element into new array

// const myNewArray=[...arr,...arr2];
// console.log(myNewArray);

const my_arr=[1,2,3,4,5,[6,7,[8,9,0]]]
const newarr=my_arr.flat(Infinity)
//flat used to show all the element of the array 
// irrective of multidimension ,it take depth ,here we give infinity
console.log(newarr);

//to check somethng is array or not 
console.log(Array.isArray("hitesh"));
//for converting string into char array ,we use from
console.log(Array.from("hitesh"));
console.log(Array.from(1234));//not work;
//and for  comverting multiple thing in an array ,we use of
console.log(Array.of(100,300,"susuhmi"))
