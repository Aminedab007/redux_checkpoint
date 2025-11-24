// src/components/ListTask.jsx
import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../features/taskSlice";
import Task from "./Task";

function ListTask() {
  const dispatch = useDispatch();

  // On récupère les tâches + le filtre depuis Redux
  const { tasks, filter } = useSelector((state) => state.tasks);

  // Filtrage des tâches selon le filtre courant
  const filteredTasks = tasks.filter((t) => {
    switch (filter) {
      case "done":
        return t.isDone;
      case "not":
        return !t.isDone;
      case "all":
      default:
        // protection : si jamais le filtre est invalide
        return true;
    }
  });

  return (
    <div>
      {/* Boutons de filtre */}
      <div className="d-flex flex-wrap gap-2 mb-3 justify-content-center">
        <button
          type="button"
          className={`btn btn-sm ${
            filter === "all" ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => dispatch(setFilter("all"))}
        >
          Toutes
        </button>
        <button
          type="button"
          className={`btn btn-sm ${
            filter === "done" ? "btn-success" : "btn-outline-success"
          }`}
          onClick={() => dispatch(setFilter("done"))}
        >
          Terminées
        </button>
        <button
          type="button"
          className={`btn btn-sm ${
            filter === "not" ? "btn-warning" : "btn-outline-warning"
          }`}
          onClick={() => dispatch(setFilter("not"))}
        >
          Non terminées
        </button>
      </div>

      {/* Liste des tâches */}
      {filteredTasks.length === 0 ? (
        <p className="text-center text-muted">
          Aucune tâche à afficher pour ce filtre.
        </p>
      ) : (
        <ul className="list-group">
          {filteredTasks.map((task) => (
            // chaque Task est dans un <li> stylé Bootstrap
            <Task key={task.id} task={task} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListTask;
