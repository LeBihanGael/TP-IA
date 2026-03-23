// Création des éléments
const form = document.createElement('div');
const input1 = document.createElement('input');
const input2 = document.createElement('input');
const button = document.createElement('button');

input1.type = 'number';
input1.placeholder = 'Première valeur';

input2.type = 'number';
input2.placeholder = 'Deuxième valeur';


button.textContent = 'Calculer la somme';


button.addEventListener('click', function() {
    const valeur1 = parseInt(input1.value);
    const valeur2 = parseInt(input2.value);

    console.log(`Somme de ${valeur1} + ${valeur2} = ${valeur1 + valeur2}`);
});

form.appendChild(input1);
form.appendChild(input2);
form.appendChild(button);

document.body.appendChild(form);