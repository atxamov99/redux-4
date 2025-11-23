import { useSelector, useDispatch } from "react-redux";
import { completeTask, resetDay } from "../slice/tasksSlice.jsx";

export default function DailyTasksCounter() {
  const { done, dailyGoal } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const progress = Math.round((done / dailyGoal) * 100);

  let color = "text-red-500";
  if (progress >= 50 && progress < 90) color = "text-yellow-500";
  if (progress >= 90) color = "text-green-500";

  return (
    <div className="p-6 bg-slate-800 rounded-xl shadow-lg text-white max-w-md mx-auto mt-6">
      <h2 className="text-xl font-bold mb-2">Счётчик задач</h2>

      <p className="text-lg">Выполнено задач: {done} / {dailyGoal}</p>
      <p className={`text-lg font-semibold ${color}`}>Прогресс: {progress}%</p>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => dispatch(completeTask())}
          className="px-4 py-2 bg-blue-600 rounded-lg"
        >
          +1 задача выполнена
        </button>

        <button
          onClick={() => dispatch(resetDay())}
          className="px-4 py-2 bg-gray-600 rounded-lg"
        >
          Сбросить день
        </button>
      </div>
    </div>
  );
}
