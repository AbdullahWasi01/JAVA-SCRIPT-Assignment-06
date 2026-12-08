
// Q-1
// let studentNames = [];

// -------------------------------------------------

// Q-2
// let studentNames = new Array ();

// ----------------------------------------------------

// Q-3
// let studentNames = ["Ahmed" , "Ali", "Ahad"]
// console.log(studentNames);

// ----------------------------------------------------

// /Q-4
// let numbers = [3 , 4 , 6]
// console.log(numbers);

// ---------------------------------------------------

// Q-5
// let result = [true , false , true , false ]
// console.log(result);

// -----------------------------------------------------

// Q-6

// let data = [ "Ali", 54 , "Sara" , 44 , true , false]
// console.log(data);

// ------------------------------------------------------

// Q-7

// let qualifications = ["SSC" , "HSC" , "BCS" , "BS" , "BCOM" , "MS" , "M.Phill." , 
//     "PhD"]

//     document.write( "<h2> Qualifications </h2>")
    
//    for (let i=0; i <qualifications.length; i++){
//         document.write((i+1) +") " + qualifications[i] + "<br>")
//     }
     
//     console.log(qualifications);

// --------------------------------------------------------

// Q-8
    
// studentNames = ["Ahmed", "Ali", "Hadi"]
// marksStudent = [320, 230, 480]

// totalMarks = 500

// percentage0= (marksStudent[0] / totalMarks) * 100 +"%"
// percentage1= (marksStudent[1] / totalMarks) * 100 +"%"
// percentage2=(marksStudent[2] / totalMarks) * 100 +"%"


// document.write("Score of " + studentNames[0] + " is " + marksStudent[0] + " Percentage is " + percentage0 + "<br>")
// document.write("Score of " + studentNames[1] + " is " + marksStudent[1] + " Percentage is " + percentage1 + "<br>")
// document.write("Score of " + studentNames[2] + " is " + marksStudent[2] + " Percentage is " + percentage2)

// --------------------------------------------------------

// Q-9
 

// colors =["White", " Red", " Yellow", " Green "]
// alert(colors) 

// a
// userUnshift= prompt("Enter which color do you want to add in the starting of the array")

// colors.unshift (userUnshift)

// document.write(colors)

// b
// userPush = prompt("Enter which color do you want to add in the ending of the array")

// colors.push (userPush)

// document.write(colors)

// c

// colors.unshift ("Blue", "Pink")

// alert(colors)

// d
// 
// colors.shift ()
// alert(colors)

// e
// colors.pop()
// alert(colors)

// f

// userIndex = +prompt("Enter on which index you want to change")
// userColor = prompt("Write color name")

// colors.splice (userIndex,0, userColor)

// alert(colors)


// g

// colors =["White", " Red", " Yellow", " Green "]
// alert(colors) 

// userIndex = +prompt("Enter which index you want to delete")
// userColors = +prompt("Enter how many colors do you want to delete?")

// colors.splice(userIndex, userColors)

// alert(colors)

// ---------------------------------------------------------------

// // Q-10

// score =[320, 230, 480, 120]

// document.write("Score of Students" + score + "<br><br/>")

// score.sort((a , b) => a-b)

// document.write("Order Score of Students is" + score + "<br>") 

// ------------------------------------------------------------

// // Q-11

// cities= ["Karachi", "Lahore",  "Islamabad", "Quetta", "Peshawar"]

// selectedCities =[ cities[2] , cities[3]]

// document.write("cities list are " + cities + "<br>")
// document.write("selected cities are " + selectedCities)

// -------------------------------------------------------------

// Q-12

// array = ["This", "is" , "my", "cat" ] ;

// string = array.join( " ")

// document.write("seperated array " + array +"<br>")
// document.write("String is " + string)

// ----------------------------------------------------------

// Q-13

// devices = ["keyboard" , "mouse" , "printer" , "monitor"]

// for ( i=0 ; i < devices.length ; i++ ){
// document.write(devices[i] + "<br><br/>")
// }

// --------------------------------------------------------

// Q-14

// devices = ["keyboard" , "mouse" , "printer" , "monitor"]

// for ( i=devices.length-1 ; i >= 0 ;  i-- ){
// document.write(devices[i] + "<br><br/>")
// }

// -----------------------------------------------------------

// Q-15

// phone = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier" ]

// document.write("<select>")

// for (i=0 ; i < phone.length ; i++){
//     document.write("<Option>" + phone[i] + "</Option>")
// }

// document.write("</select>")

// ------------------------------------------------------------