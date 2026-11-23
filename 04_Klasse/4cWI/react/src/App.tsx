import "./App.css";
import TaskItem from "./components/TaskItem";

function App() {
  return <>
    <TaskItem title="My Task" priority={1} />
    <TaskItem title="Putzen" priority={2} />
    <TaskItem title="lernen" priority={3} />

  </>
}

export default App;
