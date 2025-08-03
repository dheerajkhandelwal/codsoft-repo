let string = "";
let buttons = document.querySelectorAll('.button');
let display = document.querySelector('.display');

Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            try {
                string = eval(string) || "";
                display.value = string;
            } catch {
                display.value = "Error";
                string = "";
            }
        }
        else if (e.target.innerHTML == 'AC') {
            string = "";
            display.value = string;
        }
        else if (e.target.innerHTML == 'C') {
            string = string.slice(0, -1);
            display.value = string;
        }
        else {
            string += e.target.innerHTML;
            display.value = string;
        }
    });
});
