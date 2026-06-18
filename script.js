// city input
document.write("<h1> CITY NAME AS INPUT </h1>")
var city = prompt("ENTER CITY NAME")
if (city === "karachi"){
           alert("welcome to city of lights")
           document.write("welcome to city of light")
}
else { document.write("welcome")
}

//gender input
document.write("<h1> GENDER </h1>")
var gender = prompt("ENTER YOUR GENDER")
if (gender == "male" ){
     document.write("good morning sir")
}
else if (gender == "female"){
    document.write("good morning ma`am")
}

//traffic lights input 
document.write("<h1> TRAFFIC LIGHTS </h1> ")
var colorlight = prompt("ENTER SIGNAL COLOR LIGHT")
if (colorlight === "red" ){
    document.write("must stop")
}
else if (colorlight === "yellow"){
    document.write ("ready to move")
}
else if (colorlight === "green"){
    document.write("move now")
}
//take input to refill the fuel
document.write("<h1> REFILL OF FUEL </h1> ")
var fuel = +prompt("ENTER THE REMAINING FUEL" )
    if (fuel < 0.25 ){
        alert("please refill the fuel in your car")

    }
// check conditions in alerts
var a = 4
if (++a === 5 ){
    alert("given condition is true")
}
var b = 82
if (b++ === 83){
    alert("given condition is true")
}
var c = 12
if (c++ === 13){
        alert("given condition 1 is true")
}
if (c === 13){
        alert("given condition 2 is true")
}
if ( ++c < 14 ){
        alert("given condition 3  is true")

}
if ( c === 14 ){
        alert("given condition 4 is true")
}
// cost of material
var materialcost = 20000
var laborcost = 2000
var totalcost = materialcost + laborcost
if (totalcost === materialcost + laborcost){
    alert("the costs are equal")
}
if (true){
    alert("true")
}
if (false){
    alert("false")
}
// car and cat
if ( "car" < "cat"){
    alert("car is smaller than cat")
}
// marksheet
document.write("<table border = '1' > ")
document.write("<tr><th>percentage</th><th>grade</th><th>remarks</th></tr> ")
document.write("<tr><td>greater than and equal to 80 </td><td>A-one</td><td>excellent</td></tr> ")
document.write("<tr><td>greater than and equal to 70 </td><td>A</td><td>good</td></tr> ")
document.write("<tr><td>greater than and equal to 60 </td><td>B</td><td>you need to improve</td></tr> ")
document.write("<tr><td>less than 60 </td><td>fail</td><td>sorry</td></tr> </table> " + "<br><br><br>")
document.write ("<table border = '1'>")
document.write("<tr><td><h1>marksheet</h1></td></tr>")
document.write("<tr><td>total marks : 300 <br> marks obtained : 219 <br> percentage : 73% <br> grade : B <br> you neend improvement</td></tr></table>")
// guess game
let num = 6
var secertnum = +prompt("GUESS THE SECRET NUMBER ( 1 to 10 )")
if (secertnum === num ){
alert ("bingo ! correct answer")
}
else if ( secertnum + 1 === num || secertnum - 1 === num){
    alert ("close enough to correct answer")
}
else {
    alert ("wrong guess try again!")
}
// number divide by 3
document.write("<h1>NUMBERS DIVIDE BY 3</h1>")
var number = +prompt("ENTER A NUMBER")
if (number % 3 === 0 ){
    document.write("the number is divisible by 3")
}
else {
      document.write("the number is not divisible by 3")
}
// check even and odd numbers
document.write("<h1> CHECKS NUMBERS </h1>")
let numbers = +prompt("ENTER A NUMBER")
if (numbers % 2 === 0){
    document.write(" the number is even ")
}
else if (numbers % 2 !== 0 ){
     document.write(" the number is odd")
}
// temperature
document.write("<h1> weather check </h1>")
var temperature = +prompt("enter todays temperature")
if( temperature > 40){
    document.write("It is too hot outside")
}
else if ( temperature > 30) {
  document.write("The Weather today is Normal.")
}
else if ( temperature > 20){
    document.write("Today’s Weather is cool")
}
else if ( temperature > 10){
    document.write("OMG! Today’s weather is so Cool.")
}
//calculator
document.write("<h1> calculate numbers </h1>")
var num1 = +prompt("enter first number")
var operation = prompt("enter opertation (+ , - , * , / , %)")
var num2 = +prompt("enter second number")
if (operation === "+"){
    document.write("result :"  + " " + (num1 + num2))
}
 else if (operation === "-"){
    document.write("result :"  + " "  + (num1 - num2))
}
else if (operation === "*"){
    document.write("result :"  + " " + (num1 * num2))
}
else if (operation === "/"){
    if (operation !== 0){
document.write("result :"  + " " + (num1 / num2))
} 
else{
    document.write("you cannot divide by zero")
} 
    }
else if (operation === "%"){
    document.write("result :"  + " " + (num1 % num2))
}
