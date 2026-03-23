//Exercice 2

const input1 =document.createElement('input');
const input2 =document.createElement('input');
const boutonX = document.createElement('button');
 input1.id = 'monInput1';
 input2.id = 'monInput2';
 document.body.appendChild(input1);
 document.body.appendChild(input2);
 document.body.appendChild(boutonX);
 boutonX.onclick = () => {
 const valeur1 = input1.value, valeur2 = input2.value;
 console.log("Valeurs entrées :", valeur1, valeur2);
 };