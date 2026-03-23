//Exercice 1

var maVariableGlobal = 2
let maVariableLocal = 3
const MACONSTANTE = "coucou"
console.log("du texte") ;
console.log("uneVariableDejaDeclare") ;
console.log("la variable est"+ maVariableLocal) ;
const div0 = document.createElement('div');
 divX.textContent = "Bonjour, je suis une div ajoutée en JavaScript !";
 console.log(div0.textContent);
div0.textContent = maVariableGlobal;
const div1 = document.createElement('div');
document.body.appendChild(div1);
div1.textContent = maVariableLocal;
document.body.appendChild(div1);
const div2 = document.createElement('div');
div2.textContent = MACONSTANTE;
document.body.appendChild(div2);

