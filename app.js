const button = document.getElementById("but");
const input1kg = document.getElementById("kg");
const input2cm = document.getElementById("cm");
const output = document.getElementById("output");
button.addEventListener("click", handleClick);

function handleClick() {
    let weight = Number(input1kg.value); 
    let heightM = Number(input2cm.value) / 100;

    let BMI = weight / (heightM * heightM);

    if (BMI < 18.5) {
        output.innerText = "Jūsu ĶMI ir " + BMI.toFixed(1) + " (Nepietiekama ķermeņa masa)";
    } else if (BMI < 25) {
        output.innerText = "Jūsu ĶMI ir " + BMI.toFixed(1) + " (Normāla ķermeņa masa)";
    } else if (BMI < 30) {
        output.innerText = "Jūsu ĶMI ir " + BMI.toFixed(1) + " (Liekais svars)";
    } else {
        output.innerText = "Jūsu ĶMI ir " + BMI.toFixed(1) + " (Aptaukošanās)";
    }
    
    li = document.createElement("li")
    li.innerText = "Jūsu ĶMI ir" + BMI.toFixed(1) + "Masa: " + input1kg.value + " kg," + "Augums: " + input2cm.value + "cm";
    list.appendChild(li)

}
// - let
// - const
// - document.getElementById
// - value
// - addEventListener
// - click
// - function
// - innerHTML
// - li = document.createElement('li')
// - li.innerHTML = `some text`;
// - list.appendChild(li)





