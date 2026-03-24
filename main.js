const form = document.getElementById("feedbackForm");
const list = document.getElementById("feedbackList");

let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

function analyzeSentiment(text) {
    text = text.toLowerCase();

    const positiveWords = ["good","great","excellent","love","amazing","nice"];
    const negativeWords = ["bad","poor","worst","slow","hate","issue"];

    let score = 0;

    positiveWords.forEach(word => {
        if(text.includes(word)) score++;
    });

    negativeWords.forEach(word => {
        if(text.includes(word)) score--;
    });

    if(score > 0) return "Positive";
    if(score < 0) return "Negative";
    return "Neutral";
}

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const feedback = document.getElementById("feedback").value;
    const rating = document.getElementById("rating").value;

    const sentiment = analyzeSentiment(feedback);

    const data = {name, feedback, rating, sentiment};

    feedbacks.push(data);
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    displayFeedback();
    updateStats();

    form.reset();
});

function displayFeedback(){
    list.innerHTML = "";

    feedbacks.forEach(f => {
        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${f.name}</strong><br>
            Rating: ${f.rating} ⭐<br>
            Sentiment: ${f.sentiment}<br>
            "${f.feedback}"
        `;

        list.appendChild(li);
    });
}

function updateStats(){
    document.getElementById("total").textContent = feedbacks.length;

    let pos=0, neu=0, neg=0;

    feedbacks.forEach(f=>{
        if(f.sentiment==="Positive") pos++;
        else if(f.sentiment==="Negative") neg++;
        else neu++;
    });

    document.getElementById("positive").textContent = pos;
    document.getElementById("neutral").textContent = neu;
    document.getElementById("negative").textContent = neg;
}

document.getElementById("search").addEventListener("input", function(){
    const value = this.value.toLowerCase();

    const items = document.querySelectorAll("li");

    items.forEach(item=>{
        item.style.display =
            item.textContent.toLowerCase().includes(value)
            ? "block"
            : "none";
    });
});

displayFeedback();
updateStats();