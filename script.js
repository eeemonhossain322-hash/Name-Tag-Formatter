let firstName = "eMON       ";
let lastName = "          HoSsain";
let dept = "cse";
let cleanFirstName = firstName.trim();
// console.log(cleanFristName);
let cleanSecondName = lastName.trim();
let formatedFirstName = cleanFirstName.slice(0,1).toUpperCase() + cleanFirstName.slice(1).toLowerCase();
let cleanLastName = lastName.trim();
let formatedLastName = cleanLastName.slice(0,1).toUpperCase() + cleanLastName.slice(1).toLowerCase();
// console.log(formatedLastName);
let upperDept = dept.toUpperCase();
console.log(upperDept);
let lengthname = formatedFirstName.length + formatedLastName.length;
// console.log(`Hello, ${formatedFirstName} ${formatedLastName}! (${upperDept}) - name length: ${lengthname}`);
if (lengthname > 0){
    console.log(`Hello, ${formatedFirstName} ${formatedLastName}! (${upperDept}) - name length: ${lengthname}`);
} else{
    console.log("Invaild Name");
}