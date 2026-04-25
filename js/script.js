// ----------variable creation---------//

const container = document.createElement("div");

const heading = document.createElement("h1");

const input = document.createElement("input");

const div = document.createElement("div");
const input1 = document.createElement("input");
input1.placeholder = "Write any topic..."
const showDef = document.createElement("div");
const defi = document.createElement("button");
defi.innerText = "Get Definition";

const btn = document.createElement("button");

let show = document.createElement("div");
let show1 = document.createElement("div");

const sumri = document.createElement("button");

// -------API KEY--------//

const API_KEY = "AIzaSyDZFf-X6vGdSYKdhW7jL9BWamrRhK9E23s";

heading.textContent = "AI-Powered Content Generator";
input.placeholder = "Ask anything...";
btn.innerText = "send";
sumri.innerText = "summarized";


// ----------styling using DOM---------//

// Body styling
document.body.style.margin = "0";
document.body.style.padding = "20px";
document.body.style.boxSizing = "border-box";
document.body.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
document.body.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "flex-start";
document.body.style.minHeight = "100vh";
document.body.style.gap = "50px";

// Container styling
container.style.background = "white";
container.style.borderRadius = "15px";
container.style.boxShadow = "0 20px 60px rgba(0, 0, 0, 0.3)";
container.style.padding = "40px";
container.style.maxWidth = "500px";
container.style.width = "100%";
container.style.margin = "50px 0 0 0";

// Heading styling
heading.style.color = "#333";
heading.style.textAlign = "center";
heading.style.marginBottom = "30px";
heading.style.fontSize = "28px";
heading.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
heading.style.backgroundClip = "text";
heading.style.webkitBackgroundClip = "text";
heading.style.webkitTextFillColor = "transparent";

// Input styling
input.style.width = "100%";
input.style.padding = "12px 15px";
input.style.border = "2px solid #e0e0e0";
input.style.borderRadius = "8px";
input.style.fontSize = "16px";
input.style.marginBottom = "15px";
input.style.boxSizing = "border-box";
input.style.transition = "border-color 0.3s";

// Input focus event
input.addEventListener("focus", () => {
    input.style.outline = "none";
    input.style.borderColor = "#667eea";
});

input.addEventListener("blur", () => {
    input.style.borderColor = "#e0e0e0";
});





// Button styling

btn.style.width = "100%";
btn.style.padding = "12px";
btn.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
btn.style.color = "white";
btn.style.border = "none";
btn.style.borderRadius = "8px";
btn.style.fontSize = "16px";
btn.style.fontWeight = "600";
btn.style.cursor = "pointer";
btn.style.transition = "transform 0.2s, box-shadow 0.2s";
btn.style.marginBottom = "20px";
btn.style.textTransform = "uppercase";
btn.style.letterSpacing = "1px";


// sumri btn style------------

sumri.style.width = "100%";
sumri.style.padding = "12px";
sumri.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
sumri.style.color = "white";
sumri.style.border = "none";
sumri.style.borderRadius = "8px";
sumri.style.fontSize = "16px";
sumri.style.fontWeight = "600";
sumri.style.cursor = "pointer";
sumri.style.transition = "transform 0.2s, box-shadow 0.2s";
sumri.style.marginBottom = "20px";
sumri.style.marginTop = "20px";
sumri.style.textTransform = "uppercase";
sumri.style.letterSpacing = "1px";



// Button hover effects-------------

btn.addEventListener("mouseenter", () => {
    btn.style.transform = "translateY(-2px)";
    btn.style.boxShadow = "0 10px 20px rgba(102, 126, 234, 0.4)";
});

btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translateY(0)";
    btn.style.boxShadow = "none";
});



// sumriBtn hover--------

sumri.addEventListener("mouseenter", () => {
    sumri.style.transform = "translateY(-2px)";
    sumri.style.boxShadow = "0 10px 20px rgba(102, 126, 234, 0.4)";
});

sumri.addEventListener("mouseleave", () => {
    sumri.style.transform = "translateY(0)";
    sumri.style.boxShadow = "none";
});


// Show/Result styling-------


show.style.background = "#f5f5f5";
show.style.borderRadius = "8px";
show.style.padding = "20px";
show.style.minHeight = "100px";
show.style.color = "#333";
show.style.lineHeight = "1.6";
show.style.wordWrap = "break-word";
show.style.whiteSpace = "pre-wrap";
show.style.fontSize = "14px";
show.style.boxSizing = "border-box";


// show1----------

show1.style.background = "#f5f5f5";
show1.style.borderRadius = "8px";
show1.style.padding = "20px";
show1.style.minHeight = "100px";
show1.style.color = "#333";
show1.style.lineHeight = "1.6";
show1.style.wordWrap = "break-word";
show1.style.whiteSpace = "pre-wrap";
show1.style.fontSize = "14px";
show1.style.boxSizing = "border-box";

// Second div styling (definition panel)-------

div.style.background = "white";
div.style.borderRadius = "15px";
div.style.boxShadow = "0 20px 60px rgba(0, 0, 0, 0.3)";
div.style.padding = "40px";
div.style.width = "300px";
div.style.margin = "50px 0 0 0";

input1.style.width = "100%";
input1.style.padding = "10px";
input1.style.border = "2px solid #e0e0e0";
input1.style.borderRadius = "5px";
input1.style.fontSize = "14px";
input1.style.marginBottom = "10px";
input1.style.boxSizing = "border-box";

input1.addEventListener("focus", () => {
    input1.style.outline = "none";
    input1.style.borderColor = "#667eea";
});

input1.addEventListener("blur", () => {
    input1.style.borderColor = "#e0e0e0";
});

defi.style.width = "100%";
defi.style.padding = "10px";
defi.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
defi.style.color = "white";
defi.style.border = "none";
defi.style.borderRadius = "5px";
defi.style.fontSize = "14px";
defi.style.cursor = "pointer";
defi.style.marginBottom = "10px";

showDef.style.background = "#f5f5f5";
showDef.style.borderRadius = "5px";
showDef.style.padding = "15px";
showDef.style.minHeight = "80px";
showDef.style.color = "#333";
showDef.style.fontSize = "14px";
showDef.style.lineHeight = "1.6";

// defi button hover
defi.addEventListener("mouseenter", () => {
    defi.style.transform = "translateY(-2px)";
    defi.style.boxShadow = "0 5px 15px rgba(102, 126, 234, 0.4)";
});

defi.addEventListener("mouseleave", () => {
    defi.style.transform = "translateY(0)";
    defi.style.boxShadow = "none";
});

// -----------logic----------//

btn.addEventListener("click", async () => {
    show.innerText = "Loading response..."

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                }, body: JSON.stringify(
                    {
                        contents: [
                            {

                                parts: [{
                                    text: `${input.value} give me answer`
                                }]

                            }
                        ]
                    })
            }
        );
        const data = await response.json();
        const result = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        show.innerText = result;
        input.value = "";
    } catch (error) {
        show.innerText = "Error generating answer";
        console.log(error);
    }

})

// summarizedBtn logic--------------


sumri.addEventListener("click", async () => {
    show1.innerText = "Loading response..."

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                }, body: JSON.stringify(
                    {
                        contents: [
                            {

                                parts: [{
                                    text: `${show1.innerText} give me summary`
                                }]

                            }
                        ]
                    })
            }
        );
        const data = await response.json();
        const result = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        show1.innerText = result;
    } catch (error) {
        show1.innerText = "Error generating answer";
        console.log(error);
    }

})


// definition finder logic--------------------

defi.addEventListener("click", async () => {
    showDef.innerText = "Loading response..."

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                }, body: JSON.stringify(
                    {
                        contents: [
                            {

                                parts: [{
                                    text: `${input1.value} give me definition`
                                }]

                            }
                        ]
                    })
            }
        );
        const data = await response.json();
        const result = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        showDef.innerText = result;
    } catch (error) {
        showDef.innerText = "Error generating answer";
        console.log(error);
    }

})


// append----------

document.body.append(container);
container.append(heading, input, btn, show, sumri, show1);
document.body.append(div);
div.append(input1, defi, showDef)
