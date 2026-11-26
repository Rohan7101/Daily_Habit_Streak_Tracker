
function HabitItem({ habit, onToggle }) {
  let streak = 0;

  for (let i = habit.completed.lastIndexOf(true); i >= 0; i--) {
    if (!habit.completed[i]) 
        break;
    streak++;
  }

  return (
    <tr>
       <td className={habit.completed.includes(true) ? "completed" : ""}>
         {habit.name}
       </td>

      {habit.completed.map((done, day) => (
        <td key={day}>
          <input
            type="checkbox"
            checked={done}
            onChange={() => onToggle(habit.id, day)}
          />
        </td>
      ))}

      <td>{streak}</td>
    </tr>
  );
}

export default HabitItem;
