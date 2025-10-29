import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptRouterModule,
} from '@nativescript/angular';

@Component({
  selector: 'Home',
  templateUrl: './home.component.html',
  imports: [NativeScriptCommonModule, NativeScriptRouterModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class HomeComponent implements OnInit {

  year: string = "2020"; // год
  month: string = "Январь"; // месяц
  current_month: string = "Январь"; // текущий месяц
  current_year: string = "Январь"; // текущий год
  current_day: string = "1"; // текущий день

  index = 1;

  modal_window_year = false;

  years : string[] = ["2020","2021","2022","2023","2024","2025","2026","2027","2028","2029","2030"];
  months : string[] = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
  days : string[] = [];

  weekday: number[] = [5,6,0,1,2,3,4];

  ngOnInit() { // получаем данные пользователя
    const year = (new Date().getFullYear()).toString(); // получаем текущий год пользователя
    this.year = this.years[this.years.indexOf(year)];

    const month = new Date().getMonth(); // получаем текущий месяц пользователя
    this.month = this.months[month];
    
    const day = new Date().getDate(); // получаем текущий день пользователя
    this.current_day = day.toString();

    this.current_month = this.month;
    this.current_year = this.year;

    this.generate_days(); // генерируем дни на текущий месяц
  }

  change_year(year: string) {
    this.year = year;
    this.month = "Январь";

    this.generate_days();
  }

  ch_year(move: string) {
    let i_year = this.years.indexOf(this.year);
    if (move==='forward' && i_year!==(this.years.length-1)) {
      this.year = this.years[i_year+1];
      this.generate_days();
    }
    else if (move==='back' && i_year!==0) {
      this.year = this.years[i_year-1];
      this.generate_days();
    }
    else {
      return;
    }
  }

  change_month(move: string) { // смена месяца
    let i_year = this.years.indexOf(this.year); // индекс года
    let i_month = this.months.indexOf(this.month); // индекс месяца

    if (move==="back") { // если переходим на прошлый месяц

      if (this.month === "Январь") { // если это первый месяц года
        if (i_year === 0) { // если индекс года первый, значит долистались до самого начала и ничего не делаем
          return;
        }
        else { // если индекс года не первый, но это первый месяц, значит переходим на прошлый год
          this.year = this.years[i_year-1];
          this.month = this.months[11];
          this.generate_days();
        }
      }

      else { // если это не первый месяц года
        this.month = this.months[i_month-1];
        this.generate_days();
      }
    }
    else { // если переходим на следующий месяц

      if (this.month === "Декабрь") { // если это последний месяц года
        if (i_year === this.years.length-1) { // если индекс года последний, значит долистались до самого конца и ничего не делаем
          return;
        }
        else { // если индекс года не последний, но это последний месяц, значит переходим на следующий год
          this.year = this.years[i_year+1];
          this.month = this.months[0];
          this.generate_days();
        }
      }

      else { // если это не последний месяц года
        this.month = this.months[i_month+1];
        this.generate_days();
      }
    }

  }

  generate_days() { // генерация дней в месяце (починить эту функцию)

    const day = this.day_of_the_week(); // узнаем день недели
    const ind_day = this.weekday[day]; // узнаем индекс дня недели
    this.index = 1;
    let i_month = this.months.indexOf(this.month); // индекс месяца
    this.days = []; // очищаем массив дней перед генерацией

    for (let i=0; i<ind_day; i++) { // заполняем дни прошлого месяца
      this.days.push("");
    }
    for (let i=ind_day; i<(this.days_of_the_month(i_month)+ind_day); i++) { // заполняем дни месяца
      this.days.push(this.index.toString());
      this.index++;
    }

    if (this.days.length === 35) { // заполняем дни следующего месяца
      return;
    }
    else if (this.days.length < 35) {
      for (let i = this.days.length; i<35; i++) {
        this.days.push("");
      }
    }
    else {
      for (let i = this.days.length; i<42; i++) {
        this.days.push("");
      }
    }
  }

  code_year(): number { // узнать код года
    return (6 + Number(this.year.slice(-2)) + Math.floor(Number(this.year.slice(-2))/4))%7;
  }

  leap_year(): boolean { // определение на високосный год
    if ((Number(this.year)%4===0 && Number(this.year)%100===0 && Number(this.year)%400===0) || (Number(this.year)%4===0 && Number(this.year)%100!==0)) {
        return true;
      }
      else {
        return false;
      }
  }

  day_of_the_week(): number { // вычисляем первое число нужного месяца
    const i_month = this.months.indexOf(this.month); // индекс месяца

    let code_month : number[] = [];
    if (this.leap_year()===true) { // код месяца
      code_month = [0,3,4,0,2,5,0,3,6,1,4,6];
    }
    else {
      code_month = [1,4,4,0,2,5,0,3,6,1,4,6];
    }

    const day_of_the_week = (1 + code_month[i_month] + this.code_year())%7; // день недели
    return day_of_the_week;
  }

  days_of_the_month(i_month: number): number { // определение количества дней в месяце
    if (i_month===1 && this.leap_year()===true) {
      return 29;
    }
    else if (i_month===1 && this.leap_year()===false) { 
      return 28;
    }
    else if (i_month===0 || i_month===2 || i_month===4 || i_month===6 || i_month===7 || i_month===9 || i_month===11 ) {
      return 31;
    }
    else { 
      return 30;
    }
  }
}
