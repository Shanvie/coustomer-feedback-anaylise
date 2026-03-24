const form = document.getElementById("feedbackForm");
const list = document.getElementById("list");

let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

/* LOGIN SYSTEM */
function login(){
    const u=document.getElementById("user").value;
    const p=document.getElementById("pass").value;

    if(u==="admin" && p==="1234"){
        document.getElementById("loginBox").style.display="none";
        document.getElementById("app").style.display="block";
    }else{
        alert("Wrong Login");
    }
}

/* DARK MODE */
function toggleDark(){
    document.body.classList.toggle("dark");
}

/* SENTIMENT ANALYSIS */
function sentiment(text){

text=text.toLowerCase();

const pos=["good","excellent","great","love","fast","amazing","nice"];
const neg=["bad","worst","slow","poor","hate","problem","issue"];

let score=0;

pos.forEach(w=>{ if(text.includes(w)) score++; });
neg.forEach(w=>{ if(text.includes(w)) score--; });

if(score>0) return "Positive 😊";
if(score<0) return "Negative 😡";
return "Neutral 😐";
}

/* ADD FEEDBACK */
form.addEventListener("submit",e=>{
e.preventDefault();

const data={
name:name.value,
feedback:feedback.value,
rating:rating.value,
sentiment:sentiment(feedback.value)
};

feedbacks.push(data);
localStorage.setItem("feedbacks",JSON.stringify(feedbacks));

render();
form.reset();
});

/* DISPLAY */
function render(){
list.innerHTML="";

feedbacks.forEach((f,i)=>{
const li=document.createElement("li");

li.innerHTML=`
<b>${f.name}</b><br>
⭐ ${f.rating}<br>
${f.sentiment}<br>
"${f.feedback}"
<br>
<button onclick="del(${i})">Delete</button>
`;

list.appendChild(li);
});
}

function del(i){
feedbacks.splice(i,1);
localStorage.setItem("feedbacks",JSON.stringify(feedbacks));
render();
}

/* SEARCH */
document.getElementById("search").addEventListener("input",function(){
const v=this.value.toLowerCase();

document.querySelectorAll("li").forEach(li=>{
li.style.display=li.textContent.toLowerCase().includes(v)
?"block":"none";
});
});

/* EXPORT PDF */
function exportPDF(){
const { jsPDF } = window.jspdf;
const doc=new jsPDF();

doc.text("Customer Feedback Report",20,20);

let y=40;
feedbacks.forEach(f=>{
doc.text(`${f.name} - ${f.sentiment}`,20,y);
y+=10;
});

doc.save("feedback_report.pdf");
}

render();