import { useState } from "react";
import "./Calendar.scss";

// مثال على المناسبات
const events = [
  { date: "2026-02-07", title: "Dad's Birthday" },
  { date: "2026-02-14", title: "Valentine's Day" },
  { date: "2026-02-25", title: "Family Dinner" },
];

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const Calendar = () => {
  const today = new Date();
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());

  // حساب عدد الأيام في الشهر
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();

  // اليوم الأول من الشهر (0=Sunday, 1=Monday...)
  const firstDayIndex = new Date(selectedYear, selectedMonth, 1).getDay();

  // إنشاء مصفوفة الأيام
  const daysArray = Array(firstDayIndex).fill(null)
    .concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear(selectedYear - 1);
    } else {
      setSelectedMonth(selectedMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear(selectedYear + 1);
    } else {
      setSelectedMonth(selectedMonth + 1);
    }
  };

  const getEventsForDay = (day) => {
    const dateStr = `${selectedYear}-${String(selectedMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter(ev => ev.date === dateStr);
  };

  return (
    <div className="calendar-page">
      <div className="calendar-header">
        <button onClick={handlePrevMonth}>&lt;</button>
        <h2>{months[selectedMonth]} {selectedYear}</h2>
        <button onClick={handleNextMonth}>&gt;</button>
      </div>

      <div className="calendar-grid">
        {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => (
          <div key={d} className="day-name">{d}</div>
        ))}

        {daysArray.map((day, idx) => (
          <div key={idx} className={`day-cell ${day ? "" : "empty"}`}>
            {day && (
              <>
                <span className="day-number">{day}</span>
                {getEventsForDay(day).map((ev, i) => (
                  <div key={i} className="event">{ev.title}</div>
                ))}
              </>
            )}
       
          </div>
         
        ))}
      </div>
    </div>
  );
};

export default Calendar;
