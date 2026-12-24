#!/usr/bin/env bash
# тесты валидации ввода

LOG_FILE="validateLog.txt" # файл для сохранения отчета
NODE_BIN="${NODE_BIN:-node}" # для запуска в Windows или Linux

# объявляем необходимые переменные (пока оставлю так, возможно некоторые не понадобятся или станут локальными внутри функции)
   total=0 pass=0 fail=0 
   totalValid=0 totalInvalid=0 totalEdge=0 
   valid=0 invalid=0 edge=0

# формат: категория | описание| аргументы | ожидаемый код вывода
 cases=("valid|катет: 3, Марка электрода: МР-3, Положение: нижнее, 1 м|3 МР-3 нижнее 1|0" # пройдет
"invalid|катет отрицательный|-1 МР-3 нижнее 1|1" # пройдет. но по причине отсутствия катета, а не из-за его отрицательной велечены. Реализовать проверку leg > 0
"invalid|катет не число|abc МР-3 нижнее 1|1" # пройдет
"invalid|неизвестная марка электрода|3 Е42-XXX нижнее 1|1" # пройдет
"invalid|несуществующее положение|3 МР-3 боковое 1|1" #пройдет
"edge|катет ноль: граница снизу|0 МР-3 нижнее 1|1" # Пройдет. По причине отсутствия каткта в списке. Реализовать проверку на 0
"edge|катет на верхней границе допуска|17 МР-3 нижнее 1|1" #  пройдет. Отсутствие катета. катет 16 будет максимальным.
"edge|положение в другом регистре|3 МР-3 НИЖНЕЕ 1|0" # провал.  Не реализованно приведение к стандартному виду (реализовать позже)
"edge|лишний пробел внутри аргументов|3  МР-3  нижнее  1|0") # пройдет. Как мы выяснили, баш схлопнет пробелв. Но добавить триммер в программуне помешает

: > "$LOG_FILE" # подсмотрел такую штуку. :-буквально ничто > записать в переменную LOG_FILE. Тем самым чистим файл

 trim(){ # обрезаем пробельные символы
  local s="$1"
  s="${s#"${s%%[![:space:]]*}"}"
  s="${s%"${s##*[![:space:]]}"}"
  printf '%s' "$s"
 }

run_case() { # сейчас опять начнется))) 
  local cat="$1" desc="$2" args="$3" expected="$4"
  local output 
  output=$("$NODE_BIN" weld.js $args 2>&1) # запускаем программу
  local code=$? # запоминаем код вывода
  local verdict
  if [[ "$code" -eq "$expected" ]]; then
  verdict="Пройден"
  pass=$((pass+1))
  else
  verdict="Провален"
  fail=$((fail+1))
  fi
  echo "----------***----------"
  echo "Категория: $cat | Описание: $desc" | tee -a "$LOG_FILE" 
  echo "Ожидание: $expected  | факт: $code ---> $verdict" | tee -a "$LOG_FILE" 
  [ "$verdict" = "Пройден" ]
}

  for n in "${cases[@]}"; do
  IFS='|' read -r raw_cat raw_desc raw_args raw_exp  <<<"$n" #разрезаем по разделителю

  # раскладываем по переменным
  category=$(trim "$raw_cat")
  description=$(trim "$raw_desc")
  args=$(trim "$raw_args")
  expected=$(trim "$raw_exp")

  run_case  "$category" "$description" "$args" "$expected"  # code=$run_case "$category" "$description" "$args" "$expected" ?
  
  total=$((total+1)) # запоминаем как выглядит арифметика в баш

  case "$category" in # решил сделать case с if внутри еще не дописал
  valid) totalValid=$((totalValid+1));; 
  invalid) totalInvalid=$((totalInvalid+1));;
  edge) totalEdge=$((totalEdge+1));;
  *) echo "Неизвестная категория: $category" >&2;;
  esac
  done
