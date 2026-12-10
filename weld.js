const valueInMeters = Number(prompt("Введите значение в метрах"));

function converUnits(num){
	return num * 1000
}
let converUnitsArrow = num => num * 1000

let conver = function(num) {
	return num * 1000
}
console.log(converUnits(valueInMeters));
console.log(converUnitsArrow(valueInMeters));
console.log(conver(valueInMeters));
