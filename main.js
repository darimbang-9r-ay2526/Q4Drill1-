function CE() {
    var x = document.getElementById("Input").value;
    var error = document.getElementById("IROR");
    if (x < 0) {
        error.style.visibility = "visible";
    } 
    else if (x === "" || isNaN(x)) {
        alert("input a number");
    }
    else {
        error.style.visibility = "hidden";
        var message = "";
        if (x < 100) {
            message = "Consumption: Low usage.";
        } else if (x >= 100 && x <= 500) {
            message = "Consumption: Typical usage.";
        } else {
            message = "Consumption: High usage.";
        }
        
        alert(message)
    }
}