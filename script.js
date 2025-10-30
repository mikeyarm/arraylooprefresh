// Demo data array we will use in all examples
const foods = ['Pizza', 'Tacos', 'Ice Cream', 'Burgers', 'Pasta']

// helper function: will display whatever HTML/text we pass into the #out div
function render (html) {
  document.getElementById('out').innerHTML = html
}

/* 
  1) listFoods()
     - Use a for...of loop
     - Output all foods into the #out div (as <p> tags or list items)
*/

function listFoods () {
  // Start with an empty string to hold our HTML
  let html = '';

  // Loop through each food using for...of
  for (const food of foods) {
    html += `<p>${food}</p>`; // or use <li>${food}</li> if you want a list
  }

  // Use the provided render() helper to display it
  render(html);
}


/* 
  2) numberedFoods()
     - Use a classic for loop with index
     - Output foods as an ordered list (<ol><li>...</li></ol>)
*/
function numberedFoods () {
   // Start building the list
  let html = '<ol>';

  // Classic for loop with index
  for (let i = 0; i < foods.length; i++) {
    html += `<li>${foods[i]}</li>`;
  }

  // Close the list
  html += '</ol>';

  // Display it using the render() helper
  render(html);
}


/* 
  3) filterFoods()
     - Prompt the user for a letter
     - Loop through foods
     - Only show foods that start with that letter
     - If no matches, display a "not found" message
*/
function filterFoods () {
   // Ask the user for a letter
  const letter = prompt("Enter a letter to filter foods:").toLowerCase();

  // Start an empty string for the matching foods
  let html = '';
  let found = false;

  // Loop through the foods array
  for (let i = 0; i < foods.length; i++) {
    // Check if the food starts with the chosen letter (case-insensitive)
    if (foods[i].toLowerCase().startsWith(letter)) {
      html += `<p>${foods[i]}</p>`;
      found = true;
    }
  }

  // If no matches were found, show a message
  if (!found) {
    html = `<p>No foods found starting with "${letter.toUpperCase()}".</p>`;
  }

  // Display the results
  render(html);
}


/* 
  4) forEachFoods()
     - Use foods.forEach()
     - Output each food as a Bootstrap card
     - Cards should be placed in a centered row
*/
function forEachFoods () {
  // Start a Bootstrap row (centered using justify-content-center)
  let html = '<div class="row justify-content-center">';

  // Loop through each food using forEach
  foods.forEach(food => {
    html += `
      <div class="col-md-3">
        <div class="card text-center m-2 shadow-sm">
          <div class="card-body">
            <h5 class="card-title">${food}</h5>
          </div>
        </div>
      </div>
    `;
  });

  // Close the row
  html += '</div>';

  // Display it using render()
  render(html);
}


// ---- Event listeners (buttons) ----
document.getElementById('btnList').addEventListener('click', listFoods)
document.getElementById('btnNums').addEventListener('click', numberedFoods)
document.getElementById('btnFilter').addEventListener('click', filterFoods)
document.getElementById('btnForEach').addEventListener('click', forEachFoods)

//  ---------------STUDENT WORK SECTION--------------

/* 
  Task 1 — Uppercase List
  -----------------------
  - Use .map() to create a new array with all foods in uppercase
  - Display the results as an unordered list (<ul>)
*/
function uppercaseList () {
  // Start with an empty string to hold our HTML
  let html = '';

  // Loop through each food using for...of
  for (const food of foods) {
    html += `<p>${food.toUpperCase()}</p>`; // or use <li>${food}</li> if you want a list
  }

  // Use the provided render() helper to display it
  render(html);
}

/* 
  Task 2 — Reverse List
  ---------------------
  - Show the foods array in reverse order
  - You may use a backwards loop OR the built-in .reverse()
*/
function reverseList () {
  let html = "";

  for (const food of foods.reverse()) {
    html += `<p>${food}</p>`; // or use <li>${food}</li> if you want a list
  }

  // Use the provided render() helper to display it
  render(html);
}

/* 
  Task 3 — Random Food Picker
  ---------------------------
  - Use Math.random to pick a random food from the array
  - Display it in a Bootstrap card with a heading like "Today's Pick"
*/
function randomFoodPicker () {
  const randomIndex = Math.floor(Math.random() * foods.length);
  const randomFood = foods[randomIndex];

  const html = `<p class="card-text">${randomFood}</p>`;

  render(html);
}

/* 
  Task 4 — Word Lengths
  ---------------------
  - Loop through each food in the array
  - Count the number of characters in each one
  - Display results in the format: Food — X letters
*/
function wordLengths () {
  let html = '';

  for (const food of foods) {
    html += `<p>${food} - ${food.length}<p>`;
  }

  render(html);
}

// ---- Event listeners for the new buttons ----
// (Make sure to add matching buttons in index.html)
document.getElementById('btnUppercase').addEventListener('click', uppercaseList)
document.getElementById('btnReverse').addEventListener('click', reverseList)
document.getElementById('btnRandom').addEventListener('click', randomFoodPicker)
document.getElementById('btnLengths').addEventListener('click', wordLengths)
