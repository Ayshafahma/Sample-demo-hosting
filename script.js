// console.log("hello");
// console.error("hey");
// console.warn("eeeee");
// alert("Warning");
// // document.write("Welcome to Java Script");
const pi = 3.14;
console.log(typeof pi);
console.log(pi);

var myName;
myName = "aysha";

let profession = "engineer";

profession = "teacher";
console.log(profession);

// let doesnt allow redeclaration
// let profession="doctor"
// console.log(profession)
console.log(100 / 3);
console.log(100 % 3);
console.log(2 ** 5); //exponent

let a = 21;
a += 3;
console.log(a);
let b = 4;
b *= 3;
console.log(b);

let flag1 = true;
let flag2 = false;
console.log(flag1 || flag2);
console.log(flag1 && flag2);
console.log(!flag1);
console.log(flag1 == flag2);
let c = 10;
let d = "10";
console.log(c == d); //value comparison
console.log(c === d); //value nd type comparison
console.log(c > d);
console.log(flag1 != flag2 || 2 == 3);

let x = 10;
let y = 20;

if (x > y) {
  console.log("poyi maryak padik");
} else if (x < y) {
  console.log("very good..u have passed!!");
} else {
  console.log(`${x} is equal to ${y}`);
}

let time = new Date().getHours();
console.log(time);

if (time < 12) {
  console.log("good mrng");
} else if (time > 12 && time < 16) {
  console.log("good afrtnoon");
} else if (time > 16 && time < 18) {
  console.log("good evng");
} else {
  console.log("good night");
}

//for loop
let sum = 0;
for (let i = 0; i < 10; i++) {
  sum += i;
}
console.log(sum);

let sumeve = 0;
for (let i = 0; i < 10; i++) {
  if (i % 2 == 0) {
    sumeve += i;
  }
}
console.log(sumeve);
let student={
    name:"Bajeena",
    age:18,
    hobby:"sleeping"
}

console.log(student)
console.log(student.name)

let seasons=['winter','spring','summer','autumn','monsoon']
console.log(seasons)
console.log(seasons.length)

console.log(seasons[1])

for(let i=0;i<5;i++)
{
    console.log(seasons[i])
}
//functions
function SumofEvenNumbers(){
  let result=0
  for(let i=2;i<=10;i++)
  {
    if(i%2==0)
      result+=i
  }
  console.log(result)
}

SumofEvenNumbers()

// function SumofEvenNumbersNum(n){
//   let result=0
//   for(let i=2;i<=n;i++)
//   {
//     if(i%2==0)
//       result+=i
//   }
//   return result
// }
// let n = 20
// console.log(SumofEvenNumbersNum(n))

let age=0.75
if(age>=18)
{
  console.log("eligible to vote")
}
else if(age<1){
  console.log("crack the egg first")
}
else{
  console.log("ineligible to vote")
}

//array of objects

const employees=[{name:"aysha",age:22},{name:"sinan",age:18},{name:"poovi",age:49}]

//foreach



// function display(val){
//   console.log(val)
//   console.log(val.name)
// }

let display=(val)=>{
  console.log(val)
  console.log(val.name)
}
employees.forEach(display)
let numbers=[10,20,30,40]

numbers.forEach(displayNum)

function displayNum(val){
  console.log(val)
  console.log(numbers[1])
}

// let numbers=[10,20,30,40]

// numbers.forEach(displayNum)

// function displayNum(val){
//   console.log(val)
//   console.log(numbers[1])
// }

//arrow functions

let add=(a,b) => a+b

console.log(add(5,10))


let sumeven=(num)=>{
let result =0
for(let i=2;i<=num;i++)
  {
    if(i%2==0)
      result+=i
  }
  console.log(result)}

  sumeven(100)

  document.getElementById("demo").innerHTML = "Hello World";

  const z = document.getElementsByClassName("intro");
  document.getElementById("demo").innerHTML = 'This first paragraph (index 0) with class = "intro" is: ' + z[0].innerHTML;

  const output=document.querySelector("#query")
  output.textContent="hello rit"

  function displayDate(){
    document.getElementById("demo").innerHTML=Date()
  }