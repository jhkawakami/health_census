const addPatientButton = document.getElementById("addPatient");
const report = document.getElementById("report");
const btnSearch = document.getElementById('btnSearch');
const patients = [];

/* PATIENT FORM FUNCTIONS */

function addPatient() {
    /* Retrieve values from form */
    const name = document.getElementById("name").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const age = document.getElementById("age").value;
    const condition = document.getElementById("condition").value;

    if (name && gender && age && condition) { // If all values are filled in
        patients.push({ name, gender: gender.value, age, condition }); // push a Patient object onto the patients array
        resetForm(); // Clear form
        generateReport(); // Generate report
    }
}

function resetForm() {
    document.getElementById("name").value = "";
    document.querySelector('input[name="gender"]:checked').checked = false;
    document.getElementById("age").value = "";
    document.getElementById("condition").value = "";
}

function generateReport() {
    const numPatients = patients.length; // Get # of patients total
    const conditionsCount = { // Object w/ total counts of conditions
        Diabetes: 0,
        Thyroid: 0,
        "High Blood Pressure": 0,
    };
    const genderConditionsCount = { // Object w/ total counts of conditions based on gender
        Male: {
            Diabetes: 0,
            Thyroid: 0,
            "High Blood Pressure": 0,
        },
        Female: {
            Diabetes: 0,
            Thyroid: 0,
            "High Blood Pressure": 0,
        },
    };

    for (const patient of patients) { // For each patient
        conditionsCount[patient.condition]++; // Increment the total number of the specific condition
        genderConditionsCount[patient.gender][patient.condition]++; // Increment the number of specific conditions based on the patient's gender
    }

    report.innerHTML = `Number of patients: ${numPatients}<br><br>`;
    report.innerHTML += `Conditions Breakdown:<br>`;
    
    for (const condition in conditionsCount) { // for each condition in conditions count object
        report.innerHTML += `${condition}: ${conditionsCount[condition]}<br>`; // list the condition and count
    }

    report.innerHTML += `<br>Gender-Based Conditions:<br>`;
    for (const gender in genderConditionsCount) { // for each gender in the genderConditionsCountObject
        report.innerHTML += `${gender}:<br>`;
    
        for (const condition in genderConditionsCount[gender]) { // for each condition in each gender
            report.innerHTML += `&nbsp;&nbsp;${condition}: ${genderConditionsCount[gender][condition]}<br>`; // list the condition and count
        }
    }
}

addPatientButton.addEventListener("click", addPatient); // Event listener for add patient button

/* SEARCH FUNCTIONS */

// Search for information about a specified condition
function searchCondition() {
    const input = document.getElementById('conditionInput').value.toLowerCase(); // convert search bar value to lower case
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '';

    fetch('health_analysis.json') // URL of JSON file
        .then(response => response.json()) // If successful, move onto next set of instructions
        .then(data => {
            const condition = data.conditions.find(item => item.name.toLowerCase() === input); // From the JSON file, search for the condition if it exists

            if (condition) { // If the condition exists
                const symptoms = condition.symptoms.join(', '); // retrieve its symptoms
                const prevention = condition.prevention.join(', '); // retrieve its prevention
                const treatment = condition.treatment; // retrieve its treatment

                /* Structure the Results div HTML */
                resultDiv.innerHTML += `<h2>${condition.name}</h2>`;
                resultDiv.innerHTML += `<img src="${condition.imagesrc}" alt="hjh">`;

                resultDiv.innerHTML += `<p><strong>Symptoms:</strong> ${symptoms}</p>`;
                resultDiv.innerHTML += `<p><strong>Prevention:</strong> ${prevention}</p>`;
                resultDiv.innerHTML += `<p><strong>Treatment:</strong> ${treatment}</p>`;
            } else { // If the condition doesn't exist
                resultDiv.innerHTML = 'Condition not found.'; // error message
            }
        })
        .catch(error => { // if JSON cannot be retrieved
            console.error('Error:', error);
            resultDiv.innerHTML = 'An error occurred while fetching data.';
        });
    }

    btnSearch.addEventListener('click', searchCondition); // Event listener for search bar button