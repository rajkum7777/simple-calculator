let input = document.querySelector('input');   // select the input box
let buttons = document.querySelectorAll('button');  // select all buttons
let string = "";  // empty string to store numbers/operators
let arr = Array.from(buttons);  // convert NodeList -> Array

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            try {
                string = eval(string);        // evaluate (handles floats too)
                input.value = string;         // show result
            } catch {
                input.value = "Error";        // if invalid expression
            }
        }
        else if (e.target.innerHTML == 'AC') {
            string = "";                      // clear
            input.value = string;
        }
        else if (e.target.innerHTML == 'DEL') {
            string = string.substring(0, string.length - 1); // remove last char
            input.value = string;
        }
        
        else {
    string += e.target.innerHTML.trim();  // remove extra spaces
    input.value = string;
}

    })
});
