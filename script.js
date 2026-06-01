const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

function botReply(userText){

    let reply = "";

    userText = userText.toLowerCase();

    if(userText.includes("rice")){
        reply = "Rice requires warm temperatures, fertile soil and regular water supply.";
    }

    else if(userText.includes("wheat")){
        reply = "Wheat grows best in cool weather and well-drained loamy soil.";
    }

    else if(userText.includes("fertilizer")){
        reply = "Common fertilizers include Urea, DAP and Potash.";
    }

    else if(userText.includes("pest")){
        reply = "Use integrated pest management techniques and approved pesticides.";
    }

    else{
        reply = "Sorry, I don't have information about that yet.";
    }

    const botMessage = document.createElement("div");

    botMessage.classList.add("bot-message");

    botMessage.textContent = reply;

    chatBox.appendChild(botMessage);

    chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.addEventListener("click", function(){

    const message = userInput.value.trim();

    if(message === "") return;

    const userMessage = document.createElement("div");

    userMessage.classList.add("user-message");

    userMessage.textContent = message;

    chatBox.appendChild(userMessage);

    userInput.value = "";

    botReply(message);
});

userInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        sendBtn.click();
    }

});