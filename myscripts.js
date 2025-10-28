//shows only the age and gender page
function showAgeGenderPage() {
  document.getElementById("age-gender-page").style.display = "block";
  document.getElementById("cholesterol-page").style.display = "none";
  document.getElementById("smoking-page").style.display = "none";
  document.getElementById("blood-pressure-page").style.display = "none";
  document.getElementById("result").style.display = "none";
}

//shows only the cholesterol page
function showCholesterolPage() {
  document.getElementById("age-gender-page").style.display = "none";
  document.getElementById("cholesterol-page").style.display = "block";
  document.getElementById("smoking-page").style.display = "none";
  document.getElementById("blood-pressure-page").style.display = "none";
  document.getElementById("result").style.display = "none";
}

//shows only the smoking page
function showSmokingPage() {
  document.getElementById("age-gender-page").style.display = "none";
  document.getElementById("cholesterol-page").style.display = "none";
  document.getElementById("smoking-page").style.display = "block";
  document.getElementById("blood-pressure-page").style.display = "none";
  document.getElementById("result").style.display = "none";
}

//shows only the blood preasure page
function showBloodPressurePage() {
  document.getElementById("age-gender-page").style.display = "none";
  document.getElementById("cholesterol-page").style.display = "none";
  document.getElementById("smoking-page").style.display = "none";
  document.getElementById("blood-pressure-page").style.display = "block";
  document.getElementById("result").style.display = "none";
}

//Hides the age and gender page
function hideAgeGenderPage() {
  document.getElementById("age-gender-page").style.display = "none";
}

//Hides the cholesterol page
function hideCholesterolPage() {
  document.getElementById("cholesterol-page").style.display = "none";
}

//Hides the blood preasure page
function hideSmokingPage() {
  document.getElementById("smoking-page").style.display = "none";
}

//Hides the blood preasure page
function hideBloodPressurePage() {
  document.getElementById("blood-pressure-page").style.display = "none";
}

// Reset the form and display the age-gender page
function resetCalculator() {
  document.getElementById("age-gender-page").style.display = "block";
  document.getElementById("cholesterol-page").style.display = "none";
  document.getElementById("smoking-page").style.display = "none";
  document.getElementById("blood-pressure-page").style.display = "none";
  document.getElementById("result").style.display = "none";
}

  // Reset the form and hide the result
function resetCalculator() {
  document.getElementById("age").value = "";
  document.getElementById("gender").value = "";
  document.getElementById("total-cholesterol").value = "";
  document.getElementById("hdl-cholesterol").value = "";
  document.getElementById("smoking-status").value = "";
  document.getElementById("systolic-bp").value = "";
  document.getElementById("result").style.display = "none";
  showAgeGenderPage();
}

function calculateRisk() {
  // Get the user inputs
  const age = document.getElementById("age").value;
  const gender = document.getElementById("gender").value;
  const totalCholesterol = document.getElementById("total-cholesterol").value;
  const hdlCholesterol = document.getElementById("hdl-cholesterol").value;
  const smokingStatus = document.getElementById("smoking-status").value;
  const systolicBloodPressure = document.getElementById("systolic-bp").value;

  // Calculate the Framingham Risk Score based on gender
  let score;
  if (gender === "female") {
    score =
      pointsForMaleAge(age) +
      pointsForMaleTotalCholesterol(age, totalCholesterol) +
      pointsForHDLCholesterol(hdlCholesterol) +
      pointsForMaleSmoking(age, smokingStatus) +
      pointsForBloodPressure(systolicBloodPressure, true);
  } else {
    score =
      pointsForFemaleAge(age) +
      pointsForFemaleTotalCholesterol(age, totalCholesterol) +
      pointsForHDLCholesterol(hdlCholesterol) +
      pointsForFemaleSmoking(age, smokingStatus) +
      pointsForBloodPressure(systolicBloodPressure, false);
  }

  // Convert the score to a 10-year risk percentage
  const riskPercentage = calculateRiskPercentage(score);

  // Display the result
  document.getElementById("risk-score").textContent = `Your 10-year heart disease risk is ${riskPercentage.toFixed(2)}%`;
  showResultPage();
}

// An If statment for Males age
function pointsForMaleAge(age) {
  if (age < 35) return -1;
  else if (age < 40) return 0;
  else if (age < 45) return 3;
  else if (age < 50) return 6;
  else if (age < 55) return 8;
  else if (age < 60) return 10;
  else if (age < 65) return 11;
  else if (age < 70) return 12;
  else if (age < 75) return 14;
  else return 15;
}

// An If statment for males total cholesterol
function pointsForMaleTotalCholesterol(age, totalCholesterol) {
  if (age < 40) {
    if (totalCholesterol < 160) return 0;
    else if (totalCholesterol < 200) return 4;
    else if (totalCholesterol < 240) return 7;
    else if (totalCholesterol < 280) return 9;
    else return 11;
  } else if (age < 50) {
    if (totalCholesterol < 160) return 0;
    else if (totalCholesterol < 200) return 3;
    else if (totalCholesterol < 240) return 5;
    else if (totalCholesterol < 280) return 6;
    else return 8;
  } else if (age < 60) {
    if (totalCholesterol < 160) return 0;
    else if (totalCholesterol < 200) return 2;
    else if (totalCholesterol < 240) return 3;
    else if (totalCholesterol < 280) return 4;
    else return 5;
  } else if (age < 70) {
    if (totalCholesterol < 160) return 0;
    else if (totalCholesterol < 200) return 1;
    else if (totalCholesterol < 240) return 1;
    else if (totalCholesterol < 280) return 2;
    else return 3;
  } else {
    if (totalCholesterol < 160) return 0;
    else if (totalCholesterol < 200) return 0;
    else if (totalCholesterol < 240) return 1;
    else if (totalCholesterol < 280) return 1;
    else return 2;
  }
}

// An If statment for females age
function pointsForFemaleAge(age) {
  if (age < 35) return -7;
  else if (age < 40) return -3;
  else if (age < 45) return 0;
  else if (age < 50) return 3;
  else if (age < 55) return 6;
  else if (age < 60) return 8;
  else if (age < 65) return 10;
  else if (age < 70) return 12;
  else if (age < 75) return 14;
  else return 16;
}

// An If statment for females total cholesterol
function pointsForFemaleTotalCholesterol(age, totalCholesterol) {
  if (age < 40) {
    if (totalCholesterol < 160) return 0;
    else if (totalCholesterol < 200) return 4;
    else if (totalCholesterol < 240) return 8;
    else if (totalCholesterol < 280) return 11;
    else return 13;
  } else if (age < 50) {
    if (totalCholesterol < 160) return 0;
    else if (totalCholesterol < 200) return 3;
    else if (totalCholesterol < 240) return 6;
    else if (totalCholesterol < 280) return 8;
    else return 10;
  } else if (age < 60) {
    if (totalCholesterol < 160) return 0;
    else if (totalCholesterol < 200) return 2;
    else if (totalCholesterol < 240) return 4;
    else if (totalCholesterol < 280) return 5;
    else return 7;
  } else if (age < 70) {
    if (totalCholesterol < 160) return 0;
    else if (totalCholesterol < 200) return 1;
    else if (totalCholesterol < 240) return 2;
    else if (totalCholesterol < 280) return 3;
    else return 4;
  } else {
    if (totalCholesterol < 160) return 0;
    else if (totalCholesterol < 200) return 1;
    else if (totalCholesterol < 240) return 1;
    else if (totalCholesterol < 280) return 2;
    else return 2;
  }
}

// An If statment for Males who smoke
function pointsForMaleSmoking(age, smokingStatus) {
  if (smokingStatus === "non-smoker") return 0;
  else if (age < 40) return 8;
  else if (age < 50) return 5;
  else if (age < 60) return 3;
  else if (age < 70) return 1;
  else return 1;
}

// An If statment for females who smoke
function pointsForFemaleSmoking(age, smokingStatus) {
  if (smokingStatus === "non-smoker") return 0;
  else if (age < 40) return 9;
  else if (age < 50) return 7;
  else if (age < 60) return 4;
  else if (age < 70) return 2;
  else return 1;
}

// An If statment for HDL Cholesterol
function pointsForHDLCholesterol(hdlCholesterol) {
  if (hdlCholesterol >= 60) return -1;
  else if (hdlCholesterol >= 50) return 0;
  else if (hdlCholesterol >= 40) return 1;
  else return 2;
}

// An If statment for the blood preasure
function pointsForBloodPressure(systolicBloodPressure, isMale) {
  let points;
  if (isMale) {
    if (systolicBloodPressure < 120) return 0;
    else if (systolicBloodPressure < 130) return 1;
    else if (systolicBloodPressure < 140) return 2;
    else if (systolicBloodPressure < 160) return 3;
    else return 4;
  } else {
    if (systolicBloodPressure < 120) return 0;
    else if (systolicBloodPressure < 130) return 1;
    else if (systolicBloodPressure < 140) return 2;
    else if (systolicBloodPressure < 160) return 3;
    else return 4;
  }
}

// An If statment for calculating the risk percentage
function calculateRiskPercentage(score) {
  if (score < 9) return 1;
  else if (score < 13) return 2;
  else if (score < 15) return 3;
  else if (score < 16) return 4;
  else if (score < 17) return 5;
  else if (score < 18) return 6;
  else if (score < 19) return 8;
  else if (score < 20) return 11;
  else if (score < 21) return 14;
  else if (score < 22) return 17;
  else if (score < 23) return 22;
  else if (score < 24) return 27;
  else return 30;
}

// Shows only the Result page
function showResultPage() {
  document.getElementById("age-gender-page").style.display = "none";
  document.getElementById("cholesterol-page").style.display = "none";
  document.getElementById("smoking-page").style.display = "none";
  document.getElementById("blood-pressure-page").style.display = "none";
  document.getElementById("result").style.display = "block";
}

// function fo the slider
var ageSlider = document.getElementById("age");
  var ageValue = document.getElementById("ageValue");

  ageSlider.value = 25; // Set the initial value to 25
  ageValue.textContent = ageSlider.value; // Display the initial value

  ageSlider.oninput = function() {
    ageValue.textContent = this.value;
  }

  //makes sure the user enters either a male or female
  function validateAgeGenderForm() {
    const ageInput = document.getElementById('age');
    const genderInput = document.getElementById('gender');

    if (ageInput.value && genderInput.value) {
      showCholesterolPage();
    } else {
      alert('Please fill in all the required fields.');
    }
  }

  // Makes sure the gender box is filled
  function validateCholesterolForm() {
    const totalCholesterolInput = document.getElementById('total-cholesterol');
    const hdlCholesterolInput = document.getElementById('hdl-cholesterol');

    if (totalCholesterolInput.value && hdlCholesterolInput.value) {
      showSmokingPage();
    } else {
      alert('Please fill in all the required fields.');
    }
  }

  //makes sure the user enters one of the option
  function validateSmokingForm() {
    const smokingStatusInput = document.getElementById('smoking-status');

    if (smokingStatusInput.value) {
      showBloodPressurePage();
    } else {
      alert('Please fill in all the required fields.');
    }
  }

  //makes sure the user answers the required field
  function validateBloodPressureForm() {
    const systolicBpInput = document.getElementById('systolic-bp');

    if (systolicBpInput.value) {
      calculateRisk();
    } else {
      alert('Please fill in all the required fields.');
    }
  }