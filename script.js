let button = document.getElementById("btn");

button.addEventListener("click", function() {

    let n = document.getElementById("table").value;
    let resultDiv = document.getElementById("result");

    resultDiv.innerHTML = ""; // purana result clear karega

    for (let i = 1; i <= 10; i++) {
        resultDiv.innerHTML += n + " x " + i + " = " + (n * i) + "<br>";
    }

});