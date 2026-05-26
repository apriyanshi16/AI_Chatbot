const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");


async function sendMessage(){

    const message = userInput.value.trim();

    if(message === "") return;

    // User Message
    const userDiv = document.createElement("div");
    userDiv.classList.add("user-message");
    userDiv.innerText = message;

    chatBox.appendChild(userDiv);

    userInput.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;


    // Typing Indicator
    const typingDiv = document.createElement("div");
    typingDiv.classList.add("typing");
    typingDiv.innerText = "AI is typing...";

    chatBox.appendChild(typingDiv);

    chatBox.scrollTop = chatBox.scrollHeight;


    try{

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });


        const data = await response.json();

        typingDiv.remove();


        // Bot Message
        const botDiv = document.createElement("div");
        botDiv.classList.add("bot-message");
        botDiv.innerText = data.reply;

        chatBox.appendChild(botDiv);

        chatBox.scrollTop = chatBox.scrollHeight;

    }
    catch(error){typingDiv.remove();

        const errorDiv = document.createElement("div");
        errorDiv.classList.add("bot-message");
        errorDiv.innerText = "Something went wrong.";

        chatBox.appendChild(errorDiv);
    }
}


// Enter Key Support
userInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        sendMessage();
    }

});
