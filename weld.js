//мои первые функции)))
/*const valueInMeters = Number(prompt("Введите значение в метрах"));

function converUnits(num){
	return num * 1000
}
let converUnitsArrow = num => num * 1000

let conver = function(num) {
	return num * 1000
}
console.log(converUnits(valueInMeters));
console.log(converUnitsArrow(valueInMeters));
console.log(conver(valueInMeters));*/

// создаем объект шов с пустыми свойствами, ввод данных пока не реализован
const weld = {
	leg : null,
	length : 1, // пока ввод не реализован, задали значение в ручную
	electrodeGrade : null,
	position : null,
	// метод подсчета стоимости принимает коэффициетны объекта rates (еще не реализован)
	// позже замени аргументы на свойста объекта rates
	calculateCost(c_leg = 1, c_electrodeGrade = 1, c_position = 1, ratePerMeter = 1500 ) {
		return c_leg * c_electrodeGrade * c_position * this.length * ratePerMeter
	}
}
console.log(weld.calculateCost());// для теста, убрать после реализации ввода