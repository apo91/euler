// @ts-check

// You are given the following information, but you may prefer to do some research for yourself.
//     1 Jan 1900 was a Monday.
//     Thirty days has September,
//     April, June and November.
//     All the rest have thirty-one,
//     Saving February alone,
//     Which has twenty-eight, rain or shine.
//     And on leap years, twenty-nine.
//     A leap year occurs on any year evenly divisible by 4, but not on a century unless it is divisible by 400.
// How many Sundays fell on the first of the month during the twentieth century (1 Jan 1901 to 31 Dec 2000)?

const DAYS_IN_MONTH = {
  1: 31, // January
  2: 28, // February
  3: 31, // March
  4: 30, // April
  5: 31, // May
  6: 30, // June
  7: 31, // July
  8: 31, // August
  9: 30, // September
  10: 31, // October
  11: 30, // November
  12: 31 // December
};

/** @param {number} year
 *  @returns {boolean}
 */
function isLeapYear(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

/** @param {number} month
 *  @param {number} year
 *  @returns {number}
 */
function daysInMonth(month, year) {
  return DAYS_IN_MONTH[month] + (month === 2 && isLeapYear(year) ? 1 : 0);
}

function euler019() {
  let year = 1900;
  let month = 1;
  let day = 7;
  let daysInCurrentMonth = daysInMonth(month, year);
  let numSundays = 0;
  while (true) {
    day += 7;
    if (day > daysInCurrentMonth) {
      day = day % daysInCurrentMonth;
      month++;
      if (month > 12) {
        month = 1;
        year++;
        if (year > 2000) {
          return numSundays;
        }
      }
      if (day === 1 && year > 1900) {
        numSundays++;
      }
      daysInCurrentMonth = daysInMonth(month, year);
    }
  }
}

console.log(euler019());
