// ===============================
// AquaLink S/L Main System
// ===============================


let users = JSON.parse(
localStorage.getItem("aqualink_users")
) || [];


let currentUser = JSON.parse(
localStorage.getItem("currentUser")
) || null;





// ===============================
// REGISTER CUSTOMER
// ===============================


function register(){


let name = prompt("Enter Full Name");

let phone = prompt("Enter Phone Number");

let email = prompt("Enter Email");

let password = prompt("Create Password");



if(!name || !email || !password){

alert("Please complete all details");

return;

}



let cardNumber =
"AQL" +
Math.floor(
100000 + Math.random()*900000
);



let customer = {


id:Date.now(),

name:name,

phone:phone,

email:email,

password:password,


card:cardNumber,


balance:0,


subscription:"None",


payments:[],


usage:[],

status:"Active"


};



users.push(customer);



localStorage.setItem(

"aqualink_users",

JSON.stringify(users)

);



alert(

"Account Created Successfully\nYour AquaLink Card: "
+cardNumber

);



}









// ===============================
// LOGIN
// ===============================



function loginUser(){


let email =
document.getElementById("email").value;


let password =
document.getElementById("password").value;



let users =
JSON.parse(
localStorage.getItem("aqualink_users")
) || [];



let user =
users.find(
u =>
u.email === email &&
u.password === password
);



if(user){


localStorage.setItem(
"currentUser",
JSON.stringify(user)
);



alert("Login Successful");


window.location.href =
"customer-dashboard.html";


}

else{

alert(
"Email or Password is incorrect"
);

}


}


// ===============================
// WATER CALCULATOR
// ===============================



function calculate(){


let gallons =
Number(

document.getElementById(
"gallonInput"
).value

);



let price =
gallons * 2;



document.getElementById(
"result"
).innerHTML =

"Total Cost: LE "+price;



}










// ===============================
// BUY SUBSCRIPTION
// ===============================



function buyWater(gallons,price){


if(!currentUser){

alert(
"Login first"
);

return;

}



currentUser.balance += gallons;



currentUser.subscription =
gallons+
" Gallons Package";



let payment = {


date:
new Date()
.toLocaleDateString(),


amount:
price,


water:
gallons,


transaction:

"TX"+
Math.floor(
Math.random()*999999
)


};



currentUser.payments.push(payment);



saveUser();



alert(
"Payment Successful"
);



}










// ===============================
// SAVE USER
// ===============================



function saveUser(){


let index =
users.findIndex(

u=>
u.id===currentUser.id

);



users[index]=currentUser;



localStorage.setItem(

"aqualink_users",

JSON.stringify(users)

);



localStorage.setItem(

"currentUser",

JSON.stringify(currentUser)

);


}










// ===============================
// CARD SYSTEM
// ===============================



function checkCard(){


if(currentUser){


alert(

"Card: "+
currentUser.card+

"\nBalance: "+
currentUser.balance+
" Gallons"

);


}

else{


alert(
"Login Required"
);


}


}








// LOST CARD


function reportCard(){


alert(

"Your lost card request has been submitted"

);


}







// REPLACE CARD


function replaceCard(){


if(currentUser){


let newCard =
"AQL"+
Math.floor(
100000+
Math.random()*900000
);



currentUser.card=newCard;


saveUser();



alert(

"New Card Generated: "+
newCard

);


}



}









// ===============================
// PAYMENT SIMULATION
// ===============================


function mobileMoney(){


let method =
prompt(
"Choose Payment:\n1. Orange Money\n2. Afrimoney"
);



let amount =
prompt(
"Enter Amount"
);



alert(

"Payment Successful\n"+
"Method: "+
method+
"\nAmount: LE "+
amount

);



}










// ===============================
// NOTIFICATIONS
// ===============================


function notifications(){


if(!currentUser)
return;



if(currentUser.balance < 20){


alert(

"Low Water Balance. Please Renew Subscription."

);


}


}









// LOAD SYSTEM


window.onload=function(){


notifications();


};

function registerUser(){


let user = {

id: Date.now(),

name:
document.getElementById("name").value,

phone:
document.getElementById("phone").value,

email:
document.getElementById("email").value,

password:
document.getElementById("password").value,


card:
"AQL" + Math.floor(100000 + Math.random()*900000),


balance:0,

subscription:"None",

payments:[]

};



let users =
JSON.parse(
localStorage.getItem("aqualink_users")
) || [];



users.push(user);



localStorage.setItem(
"aqualink_users",
JSON.stringify(users)
);



alert(
"Account created successfully"
);



window.location.href="login.html";


}

function paymentType(){


let method =
document.getElementById("method").value;


let bank =
document.getElementById("bankArea");


let mobile =
document.getElementById("mobileArea");



if(method==="Bank Payment"){

bank.style.display="block";

mobile.style.display="none";

}

else if(
method==="Orange Money" ||
method==="Afrimoney" ||
method==="QMoney"
){

bank.style.display="none";

mobile.style.display="block";

}

else{

bank.style.display="none";

mobile.style.display="none";

}


}






function submitPayment(){


let plan =
JSON.parse(
localStorage.getItem("selectedPlan")
);



let payment={


method:
document.getElementById("method").value,


bank:
document.getElementById("bank").value,


amount:
plan.price,


water:
plan.gallons,


transaction:
document.getElementById("transaction").value,


date:
new Date().toLocaleDateString()


};




let user =
JSON.parse(
localStorage.getItem("currentUser")
);



user.balance += plan.gallons;



user.subscription =
plan.gallons+" Gallons Package";



user.payments.push(payment);



localStorage.setItem(
"currentUser",
JSON.stringify(user)
);



alert(
"Payment successful. Your water has been added."
);



window.location.href=
"customer-dashboard.html";


}

function goPayment(gallons, price){


localStorage.setItem(
"selectedPlan",
JSON.stringify({
gallons:gallons,
price:price
})
);



window.location.href="payment.html";


}

function submitComplaint(){


let complaint = {


id: Date.now(),


name:
document.getElementById("complaintName").value,


phone:
document.getElementById("complaintPhone").value,


message:
document.getElementById("complaintMessage").value,


status:"Pending",


date:
new Date().toLocaleDateString()


};



let complaints =
JSON.parse(
localStorage.getItem("complaints")
) || [];



complaints.push(complaint);



localStorage.setItem(
"complaints",
JSON.stringify(complaints)
);



alert(
"Your complaint has been submitted. AquaLink support will review it."
);



}