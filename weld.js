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
//=========Заглушка ввода для тестов========//
const leg = Number(process.argv[2]);
const electrode  = process.argv[3];
const position = process.argv[4];
const length = Number(process.argv[5]);

//=========справочник==========//
const rates = {
	ratePerMeter : 1500,		// базовая стоимость
	leg : {		// коэффициент по катету
		3 : 0.8, 
		4 : 1,
		6 : 1.4,
		8 : 1.8
	},
	electrode : {		// коэффициент для электродов
		'МР-3' : 1, 
		'АНО-21' : 1,
		'УОНИ-13/55' : 1.15,
		'LB-52U' : 1.2,
		'ОЗС-4' : 1.25,
		'МНЧ-2' : 1.3,
		'ЦЧ-4' : 1.35,
		'ОЗЛ-8' : 1.4,
		'ЦЛ-11' : 1.4
	},
	position : {		// коэффициент по положению
    'нижнее': 1.0,
    'вертикальное': 1.2,
    'потолочное': 1.5
  }
}

// создаем объект шов с пустыми свойствами, ввод данных пока не реализован
const weld = {
	leg,		
	length, 
	electrode,
	position,
	
	calculateCost(rates) {
		const cLeg = rates.leg[this.leg];
		const cElectrode = rates.electrode[this.electrode];
		const cPosition = rates.position[this.position];
		// проверки и валидация позже реализовать отдельной функцией
		if(cLeg === undefined || cElectrode === undefined || cPosition === undefined){
			throw new Error('Нет коэффициента в справочнике: проверь катет, электрод и положение!');
		}
		if(!Number.isFinite(this.length) || this.length <= 0){
			throw new Error('Невалидное значение длины!');
		}
		return cLeg * cElectrode * cPosition * this.length * rates.ratePerMeter
	}
}
try {
const cost = weld.calculateCost(rates);
console.log(`Стоимость шва ${cost.toFixed(2)} руб.`);
} catch (err) {
console.error('ОШИБКА: ' + err.message);
process.exitCode = 1; // сообщаем терминалу, что запуск неуспешный
}