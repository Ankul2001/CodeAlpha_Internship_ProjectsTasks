// DOM Elements
const ageForm = document.getElementById('ageForm');
const resultContainer = document.getElementById('result');
const yearsElement = document.getElementById('years');
const monthsElement = document.getElementById('months');
const daysElement = document.getElementById('days');

// Form inputs
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');

// Event listener for form submission
ageForm.addEventListener('submit', function(e) {
    e.preventDefault();
    calculateAge();
});

// Function to calculate age
function calculateAge() {
    // Get input values
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);
    
    // Check if all inputs are filled
    if (!day || !month || !year) {
        alert('Please fill in all fields!');
        return;
    }
    
    // Validate input
    if (!isValidDate(day, month, year)) {
        alert('Please enter a valid date!');
        return;
    }
    
    // Create Date objects
    const birthDate = new Date(year, month - 1, day); // month is 0-indexed
    const currentDate = new Date();
    
    // Check if birth date is in the future
    if (birthDate > currentDate) {
        alert('Birth date cannot be in the future!');
        return;
    }
    
    // Calculate age
    const age = calculateAgeDifference(birthDate, currentDate);
    
    // Display result
    displayAge(age);
}


// Function to validate date
function isValidDate(day, month, year) {
    // Basic range validation
    if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > 2024) {
        return false;
    }
    
    // Create a Date object to check if it's valid
    const date = new Date(year, month - 1, day);
    return date.getDate() === day && 
           date.getMonth() === month - 1 && 
           date.getFullYear() === year;
}

// Function to calculate age difference
function calculateAgeDifference(birthDate, currentDate) {
    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();
    
    // Adjust for negative months
    if (months < 0 || (months === 0 && days < 0)) {
        years--;
        months += 12;
    }
    
    // Adjust for negative days
    if (days < 0) {
        // Get the last day of the previous month
        const lastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
        days += lastMonth.getDate();
        months--;
        
        // Adjust years if months become negative
        if (months < 0) {
            years--;
            months += 12;
        }
    }
    
    return { years, months, days };
}

// Function to display age
function displayAge(age) {
    // Update DOM elements
    yearsElement.textContent = age.years;
    monthsElement.textContent = age.months;
    daysElement.textContent = age.days;
    
    // Show result container
    resultContainer.style.display = 'block';
    
    // Scroll to result
    resultContainer.scrollIntoView({ behavior: 'smooth' });
}

// Function to populate day dropdown
function populateDayDropdown() {
    // Clear existing options except the first one
    dayInput.innerHTML = '<option value="">Select Day</option>';
    
    // Add days 1-31
    for (let day = 1; day <= 31; day++) {
        const option = document.createElement('option');
        option.value = day;
        option.textContent = day;
        dayInput.appendChild(option);
    }
}

// Function to populate month dropdown
function populateMonthDropdown() {
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    // Clear existing options except the first one
    monthInput.innerHTML = '<option value="">Select Month</option>';
    
    // Add months with both name and number
    months.forEach((month, index) => {
        const option = document.createElement('option');
        option.value = index + 1; // Month number (1-12)
        option.textContent = month; // Month name
        monthInput.appendChild(option);
    });
}

// Function to populate year dropdown
function populateYearDropdown() {
    const currentYear = new Date().getFullYear();
    const startYear = 1900;
    
    // Clear existing options except the first one
    yearInput.innerHTML = '<option value="">Select Year</option>';
    
    // Add years from current year down to 1900
    for (let year = currentYear; year >= startYear; year--) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearInput.appendChild(option);
    }
}

// Add input validation and formatting
function setupInputValidation() {
    // No validation needed for select dropdowns as they only contain valid values
    // The validation is handled by the dropdown options themselves
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    setupInputValidation();
    populateDayDropdown();
    populateMonthDropdown();
    populateYearDropdown();
}); 