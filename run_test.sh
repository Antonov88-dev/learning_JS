#!/usr/bin/env bash
# тесты валидации ввода

LOG_FILE="validateLog.txt"   # файл для сохранения отчета
NODE_BIN="${NODE_BIN:-node}" # для запуска в Windows или Linux

# объявляем необходимые переменные (пока оставлю так, возможно некоторые не понадобятся или станут локальными внутри функции)
total=0 pass=0 fail=0

# формат: категория | описание| аргументы | ожидаемый код вывода
cases=("valid|катет: 3, Марка электрода: МР-3, Положение: нижнее, 1 м|3 МР-3 нижнее 1|0" # Пройдет
	"invalid|катет отрицательный|-1 МР-3 нижнее 1|1"                                        # Пройдет. 
	"invalid|катет не число|abc МР-3 нижнее 1|1"                                            # Пройдет
	"invalid|неизвестная марка электрода|3 Е42-XXX нижнее 1|1"                              # Пройдет
	"invalid|несуществующее положение|3 МР-3 боковое 1|1"                                   # Пройдет
	"edge|катет ноль: граница снизу|0 МР-3 нижнее 1|1"                                      # Пройдет. 
	"edge|катет на верхней границе допуска|17 МР-3 нижнее 1|1"                              #  Пройдет. 
	"edge|положение в другом регистре|3 МР-3 НИЖНЕЕ 1|0"                                    # Пройдет
	"edge|лишний пробел внутри аргументов|3  МР-3  нижнее  1|0")                            # Пройдет. Как мы выяснили, баш схлопнет пробелв. Но добавить триммер в программу не помешает

: >"$LOG_FILE" # подсмотрел такую штуку. :-буквально ничто > записать в переменную LOG_FILE. Тем самым чистим файл

trim() { # обрезаем пробельные символы
	local s="$1"
	s="${s#"${s%%[![:space:]]*}"}"
	s="${s%"${s##*[![:space:]]}"}"
	printf '%s' "$s"
}

run_case() {
	local cat="$1" desc="$2" args="$3" expected="$4"
	local output
	output=$("$NODE_BIN" weld.js $args 2>&1) # запускаем программу
	local code=$?                            # запоминаем код вывода
	local verdict
	if [[ "$code" -eq "$expected" ]]; then
		verdict="Пройден"
		pass=$((pass + 1))
	else
		verdict="Провален"
		fail=$((fail + 1))
	fi
	echo "----------***----------" | tee -a "$LOG_FILE"
	echo "Категория: $cat | Описание: $desc" | tee -a "$LOG_FILE"
	echo "Ожидание: $expected  | факт: $code ---> $verdict" | tee -a "$LOG_FILE"
	# хорошая идиома, но сейчас не нужна [ "$verdict" = "Пройден" ]
}

for n in "${cases[@]}"; do
	IFS='|' read -r raw_cat raw_desc raw_args raw_exp <<<"$n" #разрезаем по разделителю и раскладываем по переменным. Кстати почему сдесь не category description args expected?

	# обрезаем пробелы
	category=$(trim "$raw_cat")
	description=$(trim "$raw_desc")
	args=$(trim "$raw_args")
	expected=$(trim "$raw_exp")

	run_case "$category" "$description" "$args" "$expected"

	total=$((total + 1)) # запоминаем как выглядит арифметика в баш
done
# Подбиваем итоги
echo "|----------      ***     ----------" | tee -a "$LOG_FILE"
echo "| Всего тестов: $total " | tee -a "$LOG_FILE"
echo "| Пройдено: $pass | Провалено: $fail |" | tee -a "$LOG_FILE"
