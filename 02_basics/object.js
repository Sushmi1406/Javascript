// //object can be created by 2 method
// //1. by constructor (also called singleton )
// //2.by literals (like  int x=10;)

// //object is denoted by {}(holds key ,value),just like dict
// //and by default the keys are stored in the form of string there

// //object literal
// //if u asked to take a symbol and use as a key

// const sym=Symbol("key");//declration iin form a literl
// //and in object ,we usse [...];

// const first={
//     name:"sushmi",
//     age:21,
//     islogged:true,
//     sec:'f',
//     "full name":"sushmita Patel",
//     [sym]:"key"
// };
// //for access these value we have two method
// //1. obj.<name>
// //2.obj["name"]  //beacuse by default save as string

// console.log(first.name);
// console.log(first["islogged"]);
// //here we cant access fullname by ethod onr so remenber both

// console.log(first["full name"]);
// console.log( typeof first[sym]);

// //for changing any thing ,we use =,and for restrictred ,use freeze
// // Object.freeze(first);//for now ,no chage occure

// //we can make function as an object as well
// first.fun=function(){
//     console.log("helloji")
// };
// console.log(first.fun());




/************* Singleton object **************/
const obj= new Object();
//is simpply like previous ,but by constructor

console.log(obj);
//for assigning value ,we use .notation

obj.name="sushmi";
//and for making multiple obj inside obj 

obj.fullname={
    usename:{
    name:"sushmita",
    lastname:"patel"
}}
//and for calling same as by . notation


//for merginng mutiple object we use the same use in array
//{...obj1,...obj2}

//we can access it value and key as well
console.log(Object.keys(obj));
console.log(Object.values(obj));

//for checcking whether some value exist or not
console.log(Object.hasOwnProperty("isloggedin"));// give ans in boolean


//for destructor the object ,means short it name
obj.colledgename="oist";
const {colledgename:col}=obj;
console.log(col);