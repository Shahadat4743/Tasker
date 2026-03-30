import { useState } from "react";
import AddTaskModal from "./AddTaskModal";
import NoTaskFound from "./NoTaskFound";
import SearchTask from "./SearchTask";
import TaskActions from "./TaskActions";
import TaskList from "./TaskList";

export default function TaskBoard() {
  const defaultTask = {
    id: crypto.randomUUID(),
    title: "Learn React",
    description: "loren ipsum",
    tags: ["web", "react", "js"],
    priority: "High",
    isFavorite: true,
  };

  const [tasks, setTasks] = useState([defaultTask]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [taskToUpdate, setTaskToUpdate] = useState(null);

  //Handle add task....
  function handleAddEditTask(newTask, isAdd) {
    if (isAdd) {
      setTasks([...tasks, newTask]);
    } else {
      setTasks(
        tasks.map((task) => {
          if (task.id === newTask.id) {
            return newTask;
          }
          return task;
        }),
      );
    }

    if (newTask.title && newTask.description && newTask.tags.length > 0) {
      setShowAddModal(false);
    } else {
      alert("Fill All Field!");
    }
  }

  //Handdle edit task,,,,,,,
  function handleEditTask(task) {
    setTaskToUpdate(task);
    setShowAddModal(true);
  }

  //handle Close Modal....
  function handleCloseModal() {
    setShowAddModal(false);
    setTaskToUpdate(null);
  }

  //Handle Delete Task....
  function handleDeleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  //Handle Delete All Tasks...
  function handleDeleteAllTask() {
    setTasks([]);
  }

  //Handle Favorite
  function handleFavorite(id) {
    const taskIndex = tasks.findIndex((task) => task.id === id);
    const newTasks = [...tasks];
    newTasks[taskIndex].isFavorite = !newTasks[taskIndex].isFavorite;
    setTasks(newTasks);
  }

  //Handle Serarch List.........
  function handleSerach(searchTerm) {
    if (searchTerm) {
      const serachedList = tasks.filter((task) =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setTasks([...serachedList]);
    } else {
      setTasks(tasks);
    }
  }

  return (
    <section className="mb-20" id="tasks">
      {showAddModal && (
        <AddTaskModal
          onSave={handleAddEditTask}
          taskToUpdate={taskToUpdate}
          onCloseClick={handleCloseModal}
        />
      )}
      <div className="container">
        {/* Search Box */}
        <SearchTask onSearch={handleSerach} />
        {/* Search Box Ends */}
        <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
          <TaskActions
            onAddClick={() => setShowAddModal(true)}
            onDeleteAllClick={handleDeleteAllTask}
          />
          {tasks.length > 0 ? (
            <TaskList
              tasks={tasks}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onFav={handleFavorite}
            />
          ) : (
            <NoTaskFound />
          )}
        </div>
      </div>
    </section>
  );
}
