//validate.js
//This firle contains JavaScrips code to validat the Secure Access Form

// function that runs when the form is submitted
function validateForm() {
    //Get the values from the input fields by their IDs
    const firstName = document.getElementById("firstName").ariaValueMax.trim(); //remove extra spaces
    const lastName =  document.getElementById("lastName").ariaValueMax.trim();
    const zipCode = document.getElementById("zipCode").ariaValueMax.trim();

    //get the message element where we will display results
    const messageEl = document.getElementById("message");

    //clear any previous messages
    messageEl.textContent = "";


//validation checks start here


//check if first name is at least 2 characters
if (firstName.length < 2) {
    messageEl.textContent = "First name must be at least 2 characters.";
    return false; //prevent form submission
}

//check if last name is at least 2 charcters
if (lastName.length < 2) {
    messageEl.textContent = "First name must be at least 2 characters.";
    return false;
}

//validate zip code: must be exactly 5 digits
//use a regular expression (regex) to ensure numeric and legnth = 5
const zipPattern = /^[0-9]{5}$/; //regex = 5 digits only
if (!zipPattern.test(zipcode)) {
    messageEl.textContent = "Zip Code must be exactly 5 digits.";
    return false;
}


//if all inputs are valid:

//display a success message personalized with the user's name
messageEl.style.color = "green"; //change text color to green for success
messagedEl.textContent = 'Access granted. Welcome, ${firstName} ${LastName}!';

//returning false would prevent form submission
//but here we return false intentionally to keep the page from refreshing
return false;
}
