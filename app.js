let users = {};

function register(){
let u = document.getElementById("ruser").value;
let p = document.getElementById("rpass").value;

users[u] = {password:p,balance:0};

alert("Account created");
}

function login(){
let u = document.getElementById("luser").value;
let p = document.getElementById("lpass").value;

if(users[u] && users[u].password==p){
document.getElementById("dashboard").style.display="block";
alert("Login success");
}else{
alert("Wrong login");
}
}

function deposit(){
alert("Contact for deposit: 9263600728");
}

function withdraw(){
alert("Withdraw request sent");
}