window.onload = function(){
    
    document.getElementById("op-sum").onclick = function() {
        ejecutarOperacion("+");
    }

    document.getElementById("op-res").onclick = function() {
        ejecutarOperacion("-");
    }

    document.getElementById("op-mul").onclick = function() {
        ejecutarOperacion("*");
    }

    document.getElementById("op-div").onclick = function() {
        ejecutarOperacion("/");
    }
    
    document.getElementById("op-mod").onclick = function(){
        ejecutarOperacion("%");
    }

    document.getElementById("op-clear").onclick = function(){
        document.getElementById("num1").value = "";
        document.getElementById("num2").value = "";
        document.getElementById("resultado").innerText = "";
    }

    function ejecutarOperacion(operacion){
        const num1 = parseFloat(document.getElementById("num1").value);
        const num2 = parseFloat(document.getElementById("num2").value);
        let res;
        switch (operacion){
            case '+':
                res = num1 + num2;
                break;
            case '-':
                res = num1 - num2;
                break;
            case '*':
                res = num1 * num2;
                break;
            case '/':
                if (num2 !== 0)
                    res = num1 / num2;
                else
                    res = "Num2 no puede ser 0";
                break;
            case '&':
                res = num1 % num2;
                break;
        }   
        document.getElementById("resultado").innerText = res;
    }
}
