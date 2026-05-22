function comparar(){
//alert ("esto es un mensaje java")
let n1 = parseInt (document.getElementById ("n1").value)
let n2 = parseInt (document.getElementById ("n2").value)
if (n1 > n2)
    alert(n1 + " es mayor ")
else if(n2 > n1 )
    alert(n2 + " es mayor")
else
    alert ( " los numeros son iguales")

}