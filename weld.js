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
//==========класс шов==========
class Weld{
    constructor(leg, electrode, position, length){
        this.leg = leg;
        this.electrode = electrode;
        this.position = position;
        this.length = length;
        this.status = "в работе";
    }
    describe(oneLine){
        if(oneLine){
            return`катет: ${this.leg}, марка электрода: ${this.electrode}, пространственное положение: ${this.position}, длина шва: ${this.length}, статус: ${this.status}`
        }
        return`катет: ${this.leg}\nмарка электрода: ${this.electrode}\nпространственное положение: ${this.position}\nдлина шва: ${this.length}\nстатус: ${this.status}`
    }
    addLength(meters){
        this.length += meters;
    }
    finish(){
        this.status = "сдан";
    }
    //==========калькулятор цены==========//	
	calculateCost(rates) {
		validateWeld(this, rates);
		const cLeg = rates.leg[this.leg];
		const cElectrode = rates.electrode[this.electrode];
		const cPosition = rates.position[this.position];
		
		return cLeg * cElectrode * cPosition * this.length * rates.ratePerMeter
	}
}
//==========создаем объект шва==========//
const weld = new Weld(leg, electrode, position, length);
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
//=============валидация ввода================
function validateWeld(weld, rates) {
  if (rates.leg[weld.leg] === undefined) {
    throw new Error('Нет коэффициента для катета: ' + weld.leg);
  }
  if (rates.electrode[weld.electrode] === undefined) {
    throw new Error('Нет коэффициента для электрода: ' + weld.electrode);
  }
  if (rates.position[weld.position] === undefined) {
    throw new Error('Нет коэффициента для положения: ' + weld.position);
  }
  if (!Number.isFinite(weld.length) || weld.length <= 0) {
    throw new Error('Невалидное значение длины: ' + weld.length);
  }
}

try {
const cost = weld.calculateCost(rates);
console.log(`Стоимость шва ${cost.toFixed(2)} руб.`);
console.log(weld.describe(false));
weld.addLength(1.5);
weld.finish();
console.log(weld.describe(true));
} catch (err) {
console.error('ОШИБКА: ' + err.message);
process.exitCode = 1; // сообщаем терминалу, что запуск неуспешный
}