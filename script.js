//1
function is_perfect_number(num) {
    let sum = 0;
    for (let i = 1; i < num; i++) {
        if (num % i === 0) {
            sum += i;
        }
    }
    return sum === num;
}

//2
function squares_to_n(n) {
    let squares = [];   
    for (let i = 1; i <= n; i++) {
        squares.push(i * i);
    }
    return squares;
}

function cubes_to_n(n) {
    let cubes = [];
    for (let i = 1; i <= n; i++) {
        cubes.push(i * i * i);
    }
    return cubes;
}

function power_according_parity(n) {
    let result = [];
    if (n % 2 === 0) {
        result = squares_to_n(n);
    } else {
        result = cubes_to_n(n);
    }
    
    return result;
}

//3

function invert_number(num) {
    let inverted = 0;
    while (num > 0) {
        let digit = num % 10;
        inverted = inverted * 10 + digit;
        num = Math.floor(num / 10);
    }
    return inverted;
}

//4

function palindrome_number(num) {
    return num === invert_number(num);
}

//5

function occurrences_of_digit(num, digit) {
    let count = 0;
    while (num > 0) {
        let current_digit = num % 10;
        if (current_digit === digit) {
            count++;
        }
        num = Math.floor(num / 10);
    }
    return count;
}

//6

function num_to_binary(num) {
    let binary = '';
    while (num > 0) {
        binary = (num % 2) + binary;
        num = Math.floor(num / 2);
    }
    return binary || '0';
}

//7

function is_prime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function prime_even_odd(num) {
    let prime = is_prime(num);
    if (num % 2 === 0) {
        return prime ? 'even prime' : 'even';
    } else {
        return prime ? 'odd prime' : 'odd';
    }
}

//8 - Menu Handler

const handleMenu = {
    currentOption: null,

    init() {
        // Add event listeners to all option buttons
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const option = btn.getAttribute('data-option');
                this.showForm(option);
            });
        });
    },

    showForm(option) {
        this.currentOption = option;
        
        // Hide all forms
        document.querySelectorAll('.form').forEach(form => {
            form.classList.add('hidden');
        });

        // Clear previous results
        document.getElementById(`result-${option}`).textContent = '';
        document.getElementById(`result-${option}`).className = 'result';

        // Show selected form
        document.getElementById(`form-${option}`).classList.remove('hidden');

        // Switch views
        document.getElementById('menuView').classList.remove('active');
        document.getElementById('formView').classList.add('active');

        // Focus on first input
        const firstInput = document.getElementById(`form-${option}`).querySelector('input');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 300);
        }
    },

    execute(option) {
        const resultDiv = document.getElementById(`result-${option}`);
        resultDiv.className = 'result';
        resultDiv.textContent = '';

        try {
            let result;
            
            switch (parseInt(option)) {
                case 1:
                    const num1 = parseInt(document.getElementById('input-1').value);
                    if (isNaN(num1)) throw new Error('Please enter a valid number');
                    if (is_perfect_number(num1)) {
                        result = "It's a perfect number!";
                        resultDiv.classList.add('success');
                    } else {
                        result = "It's not a perfect number.";
                        resultDiv.classList.add('warning');
                    }
                    break;

                case 2:
                    const num2 = parseInt(document.getElementById('input-2').value);
                    if (isNaN(num2)) throw new Error('Please enter a valid number');
                    result = power_according_parity(num2).join(', ');
                    resultDiv.classList.add('success');
                    break;

                case 3:
                    const num3 = parseInt(document.getElementById('input-3').value);
                    if (isNaN(num3)) throw new Error('Please enter a valid number');
                    result = "Inverted: " + invert_number(num3);
                    resultDiv.classList.add('success');
                    break;

                case 4:
                    const num4 = parseInt(document.getElementById('input-4').value);
                    if (isNaN(num4)) throw new Error('Please enter a valid number');
                    if (palindrome_number(num4)) {
                        result = "It's a palindrome!";
                        resultDiv.classList.add('success');
                    } else {
                        result = "It's not a palindrome.";
                        resultDiv.classList.add('warning');
                    }
                    break;

                case 5:
                    const num5 = parseInt(document.getElementById('input-5-num').value);
                    const digit = parseInt(document.getElementById('input-5-digit').value);
                    if (isNaN(num5) || isNaN(digit)) throw new Error('Please enter valid numbers');
                    result = "Occurrences of " + digit + ": " + occurrences_of_digit(num5, digit);
                    resultDiv.classList.add('success');
                    break;

                case 6:
                    const num6 = parseInt(document.getElementById('input-6').value);
                    if (isNaN(num6)) throw new Error('Please enter a valid number');
                    result = "Binary: " + num_to_binary(num6);
                    resultDiv.classList.add('success');
                    break;

                case 7:
                    const num7 = parseInt(document.getElementById('input-7').value);
                    if (isNaN(num7)) throw new Error('Please enter a valid number');
                    result = "The number is: " + prime_even_odd(num7);
                    resultDiv.classList.add('success');
                    break;

                default:
                    throw new Error('Invalid option');
            }

            resultDiv.textContent = result;
        } catch (error) {
            resultDiv.classList.add('error');
            resultDiv.textContent = 'Error: ' + error.message;
        }
    },

    goBack() {
        // Clear all inputs
        document.querySelectorAll('.form input').forEach(input => {
            input.value = '';
        });

        // Clear all results
        document.querySelectorAll('.result').forEach(result => {
            result.textContent = '';
            result.className = 'result';
        });

        // Switch views
        document.getElementById('formView').classList.remove('active');
        document.getElementById('menuView').classList.add('active');

        this.currentOption = null;
    }
};


document.addEventListener('DOMContentLoaded', () => {
    handleMenu.init();
});
