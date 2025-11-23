import Header from './components/Header';
import DailyTasksCounter from './components/DailyTasksCounter';
import { useDispatch } from "react-redux";
import { addNotification, clearNotifications } from './slice/notificationsSlice';

export default function App() {
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header />

      <DailyTasksCounter />

      <div className="max-w-md mx-auto mt-10 p-4">
        <h2 className="text-xl font-bold mb-3">Уведомления</h2>

        <div className="flex gap-3">
          <button
          onClick={() => dispatch(addNotification())}
          className="px-4 py-2 bg-blue-600 rounded-lg"
          >Добавить уведомление</button>

          <button
          onClick={() => dispatch(clearNotifications())}
          className="px-4 py-2 bg-blue-600 rounded-lg"
          >Очистить все</button>
        </div>
      </div>
    </div>
  )
}