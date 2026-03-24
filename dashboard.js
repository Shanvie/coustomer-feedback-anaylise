let data = JSON.parse(localStorage.getItem("feedbacks")) || [];

let pos=0,neg=0,neu=0;

data.forEach(f=>{
if(f.sentiment.includes("Positive")) pos++;
else if(f.sentiment.includes("Negative")) neg++;
else neu++;
});

new Chart(document.getElementById("chart"),{
type:"bar",
data:{
labels:["Positive","Neutral","Negative"],
datasets:[{
label:"Feedback Analysis",
data:[pos,neu,neg]
}]
}
});