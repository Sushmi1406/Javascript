let score=undefined
let stringscore=String (score)
// console.log(typeof stringscore)
// console.log(stringscore)

// 33=> string 
// null =>give null but type  string 
// undefined => give undefined but of type string

let istrue="sushmi"
let boolval=Boolean(istrue)
console.log(boolval)
console.log(typeof boolval)

// 1 =>true ,0 => false
// null =>false,undefine =>false
// random string => true
// random digit(-inf to inf) => true

let strnum=false;
let num=Number(strnum)
// console.log(num)
// console.log(typeof num)

// "number" => number
//"number+alph" =>NaN,
//null =>0 ,undefined =>NaN
// true =>1, false =>0 
// 


/***************   OPerations ************/
 // basic opreatsion like +,-,*,/,%,... ,BUT here satrt connfusion
console.log(1+"2")
console.log(1+2+"4")
console.log(1+"2"+4)
console.log("1"+(2+3))
console.log("1"+2+3)
console.log(1+("2"+3))

//for  this read documentaion of ecma  and js mdn  


/***********  COMPARISON   ************/
//NORMLA COMPARISON LIKE <,>,<=,>=,==,!=,


let a=9;
let b=3
// console.log(a<<b)

/* here << called left shift ,it elaborate like ex x<<y ( x *(2**y)  ,
  so 9*(2**3)=72 ,and <<= means evaluate and assign it 
  example x<<=y means x=x<<y 
  */

let x=-5;
let y=2;
// console.log(x>>y)
/*  
it juat remove that no of digit from first written no and adds  0 from left in 
+ve no and 1 in -ve no..

to make -ve no invert it binary value from 1->0 and 0->1, but in 32 bit 
ex=  5=00000101 so -5 = 11111010,
so, 5>>2 means remove last 2 digit and add 2's "1" from left so ans will be  111111101 
(to see its ans but again invert the digit and find and dont forgot to addd "- sign")
same for >>== it evaluate and assign it 

 */


//next comparision of strings
// console.log("2">1);   // true 2>1
// console.log("02">1);  // true 2>1

/* here by default it convert the string  no into number but 
not all time give pridectable output */


console.log(null > 0);
console.log(null == 0);
console.log(null >= 0);
//1. here js treat null as 0,because of relational operator
// 2. here it not treat null as 0,same for ("===" not only check for value  it also check it data type)
//3. again ,due to relational opeerator it treat null as 0 

// console.log(undefined > 0);
// console.log(undefined == 0);
// console.log(undefined >= 0);
//  for alll it give false 