// AquaLink Admin System


let users =
JSON.parse(
localStorage.getItem("aqualink_users")
) || [];





function adminLogin(){


let username =
document.getElementById("adminUser").value;


let password =
document.getElementById("adminPass").value;




if(
username==="admin" &&
password==="aqualink2026"

){


document.getElementById(
"adminLogin"
).style.display="none";



document.getElementById(
"adminPanel"
).style.display="block";



loadCustomers();
loadComplaints();


}

else{


alert(
"Wrong Admin Details"
);


}


}









function loadCustomers(){


users =
JSON.parse(
localStorage.getItem("aqualink_users")
) || [];



document.getElementById(
"totalCustomers"
).innerHTML=
users.length;




let table =
document.getElementById(
"customerTable"
);



table.innerHTML="";




users.forEach((user,index)=>{


let row =
document.createElement("tr");



row.innerHTML=`

<td>${user.name}</td>

<td>${user.email}</td>

<td>${user.card}</td>

<td>${user.balance} GAL</td>

<td>${user.status}</td>


<td>

<button onclick="blockUser(${index})">

Block

</button>

</td>


`;



table.appendChild(row);



});



}









function blockUser(index){



users[index].status="Suspended";



localStorage.setItem(

"aqualink_users",

JSON.stringify(users)

);



alert(
"Customer Card Suspended"
);



loadCustomers();



}
function loadComplaints(){


let complaints =
JSON.parse(
localStorage.getItem("complaints")
) || [];



let table =
document.getElementById(
"complaintTable"
);



if(!table) return;



table.innerHTML="";



complaints.forEach((c,index)=>{


let row =
document.createElement("tr");


row.innerHTML=`

<td>${c.name}</td>

<td>${c.phone}</td>

<td>${c.message}</td>

<td>${c.status}</td>


<td>

<button onclick="solveComplaint(${index})">

Solved

</button>

</td>

`;


table.appendChild(row);



});


}




function solveComplaint(index){


let complaints =
JSON.parse(
localStorage.getItem("complaints")
);



complaints[index].status="Resolved";



localStorage.setItem(
"complaints",
JSON.stringify(complaints)
);



loadComplaints();


}