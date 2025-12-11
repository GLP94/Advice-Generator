const id = document.getElementById("adviceId");
const text = document.getElementById("adviceText");
const button = document.querySelector("button");

async function adviceGetter() {

    await fetch("https://api.adviceslip.com/advice")
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error(`Error: ${response.status}`)
            }
        })
        .then(data => {
            id.innerText = `${data.slip.id}`;
            text.innerText = `“${data.slip.advice}”`;
        })
        .catch(err => {
            console.log(`${err.type}: ${err.text}`);
        })

}

adviceGetter();

button.addEventListener("click", adviceGetter);