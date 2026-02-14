import { useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import "./App.css";
import Column from "./components/Column/Column";

import { sortableKeyboardCoordinates, arrayMove } from "@dnd-kit/sortable";
import Input from "./components/Input/Input";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Add tests to homepage" },
    { id: 2, title: "Fix styling in about section" },
    { id: 3, title: "Learn how to center a div" },
  ]);

  const addTask = (task) => {
    setTasks([...tasks, { id: tasks.length + 1, title: task }]);
  };

  const handleDragEnd = (e) => {
    const { active, over } = e;

    const getTaskPos = (id) => tasks.findIndex((task) => task.id === id);

    if (!over || active.id === over.id) return;

    setTasks((tasks) => {
      const orignalPos = getTaskPos(active.id);
      const newPos = getTaskPos(over.id);

      return arrayMove(tasks, orignalPos, newPos);
    });
  };

  // const sensors = useSensors(
  //   useSensor(PointerSensor),
  //   useSensor(TouchSensor),
  //   useSensor(KeyboardSensor, {
  //     coordinateGetter: sortableKeyboardCoordinates,
  //   }),
  // );

  return (
    <div className="App">
      <h1 style={{ textAlign: "center" }}>Task</h1>
      <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <Input onSubmit={addTask} />
        <Column tasks={tasks} />
      </DndContext>
    </div>
  );
}

export default App;
