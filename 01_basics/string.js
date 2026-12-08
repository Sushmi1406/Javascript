// w use both "" or '' for declaration of string

// string interpultion
//  we use doller and bracks for shwing ths more convenient way 
const name="sushmita"
const rollno =123
 console.log(`my name is ${name} and my rollno is ${rollno}`)

 ///string method 
 const val= "suhsmita "
 console.log(val.substring(0,5))
 console.log(val.slice(-8,5))
 console.log(val)
 /* both give diff because
  primitive data type use copy and store in stack
*/

/* the thing is both work same but,in substring -ve value cant be taken ,
   it automatically connvert it to 0,but 
   in slice it  take -ve value and stert indexing from -1 from end and 
   give result acc to it.
 */
