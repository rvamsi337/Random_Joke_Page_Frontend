# Random Joke Page
A fun web application that fetches and displays random jokes using an external API. Built with HTML, CSS, JavaScript, and Bootstrap.

## Features
- Displays a random joke when the button is clicked.
- Shows a Bootstrap spinner while fetching the joke.
- Fetches jokes dynamically from an API.

## How to Use
1. Open `index.html` in a browser.
2. Click the **Get Joke** button.
3. A spinner will appear while the joke is being fetched.
4. The joke will be displayed inside the paragraph with id `jokeText`.

## API
- Endpoint: https://apis.ccbp.in/jokes/random
- Method: GET
- Example Response: { "value": "This is a random joke." }
- Joke text is available in the `value` key of the response.

## Elements
- Joke Text → `id="jokeText"`
- Joke Button → `id="jokeBtn"`

## Technologies
- HTML5
- CSS3
- JavaScript (Fetch API)
- Bootstrap 5

## File Structure
/random-joke-page  
│── index.html  
│── style.css  
│── script.js  
└── README.md

