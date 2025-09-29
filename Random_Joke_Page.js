let jokeBtnEle = document.getElementById('jokeBtn');
let jokeTextEle = document.getElementById("jokeText");
let spinnerEl = document.getElementById("spinner");

function jokeButton() {
    let options = {
        method: "GET"
    }
    spinnerEl.classList.remove("d-none");
    jokeTextEle.classList.add("d-none");
    fetch("https://apis.ccbp.in/jokes/random", options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            //console.log(jsonData);
            spinnerEl.classList.add("d-none");
            jokeTextEle.classList.remove("d-none");
            let {
                value
            } = jsonData;
            jokeTextEle.textContent = value;
        });
}

jokeBtnEle.addEventListener("click", jokeButton);