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
const electrode  = (process.argv[3]);
const position = (process.argv[4]);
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
//==========класс шов==========
class Weld{
  #leg;
  #electrode;
  #position;
  #length;
  #status;
    constructor(leg, electrode, position, length){
        electrode = String(electrode ?? "").trim().toUpperCase();
        position = String(position ?? "").trim().toLowerCase();
        validateWeld(leg, electrode, position, length);
        this.#electrode = electrode;
        this.#position = position;
        this.#leg = leg;
        this.#length = length;
        this.#status = Weld.STATUS_IN_WORK;
    }
    //==========Геттеры ==========//
    get leg(){
      return this.#leg;
    }
    get electrode(){
      return this.#electrode
    }
    get position(){
      return this.#position;

    }get length(){
      return this.#length;
    }
    get status(){
      return this.#status
    }
    //==========константы==========..
    static STATUS_IN_WORK = "в работе";
    static STATUS_DONE = "сдан";
    //==========сеттер статуса==========//
    set status(value){
      if (this.status !== Weld.STATUS_IN_WORK || value !== Weld.STATUS_DONE ){
        throw new Error( `Недопустимый переход статуса: «${this.#status}» → «${value}»`);
      }
      this.#status = value;
    }
     //==========калькулятор цены==========//	
    calculateCost(rates) {
      const cLeg = rates.leg[this.leg];
      const cElectrode = rates.electrode[this.electrode];
      const cPosition = rates.position[this.position];
      
		return cLeg * cElectrode * cPosition * this.length * rates.ratePerMeter
	}

    describe(oneLine){
        if(oneLine){
            return`катет: ${this.leg}, марка электрода: ${this.electrode}, пространственное положение: ${this.position}, длина шва: ${this.length}, статус: ${this.status}`
        }
        return`катет: ${this.leg}\nмарка электрода: ${this.electrode}\nпространственное положение: ${this.position}\nдлина шва: ${this.length}\nстатус: ${this.status}`
    }
    addLength(meters){

        this.#length = validateAddLength(meters, this.#length);
        
    }
    finish(){
        this.status = Weld.STATUS_DONE;
    }
}

//=============Функция валидации================
function validateWeld(leg, electrode, position, length) {
  if (!Number.isFinite(leg) || leg <= 0){
    throw new RangeError('Катет не может быть нулевым или отрицательным');
  }
  if (leg > 16){
    throw new RangeError('Катет вне допуска (макс: 16)');
  }
  if (rates.leg[leg] === undefined) {
    throw new Error('Нет коэффициента для катета: ' + leg);
  }
  if (rates.electrode[electrode] === undefined) {
    throw new Error('Нет коэффициента для электрода: ' + electrode);
  }
  if (rates.position[position] === undefined) {
    throw new Error('Нет коэффициента для положения: ' + position);
  }
   if (!Number.isFinite(length) || length <= 0) {
    throw new RangeError('Невалидное значение длины: ' + length);
  }
}
//==========Валидатор AddLength==========//
function validateAddLength(meters, currentLength){
   if (!Number.isFinite(meters || meters === 0)) {
    throw new RangeError('Невалидное изменение длины: ' + meters);
}
  const newLength = currentLength + meters;
  if(currentLength + meters <= 0) {
    throw new RangeError(`Невозможно изменить длину. Результат: ${newLength}`);
  }
  return newLength;
}
//==========Ловим возможные ошибки==========//
try {
      //==========создаем объект шва==========//
const weld = new Weld(leg, electrode, position, length);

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
