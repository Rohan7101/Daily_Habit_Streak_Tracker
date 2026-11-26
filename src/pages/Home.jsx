import { useState } from "react";
import HabitItem from "../components/HabitItem";

function Home() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const [habits, setHabits] = useState([
    { id: 1, name: "Reading", completed: Array(7).fill(false) },
    { id: 2, name: "Exercise", completed: Array(7).fill(false) },
    { id: 3, name: "Coding", completed: Array(7).fill(false) },
    { id: 4, name: "Drinking Water", completed: Array(7).fill(false) },
    { id: 5, name: "Gaming", completed: Array(7).fill(false) }
  ]);

  function toggleHabit(id, day) {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const completed = [...habit.completed];
        completed[day] = !completed[day];
        return { ...habit, completed };
      }
      return habit;
    }));
  }

  return (
    <div className="container">
      <h1>Daily Habit Streak Tracker</h1>

      <table>
        <thead>
          <tr>
            <th>Habit</th>
            {days.map(day => <th key={day}>{day}</th>)}
            <th>Streak</th>
          </tr>
        </thead>

        <tbody>
          {habits.map(habit => (
            <HabitItem
              key={habit.id}
              habit={habit}
              onToggle={toggleHabit}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
