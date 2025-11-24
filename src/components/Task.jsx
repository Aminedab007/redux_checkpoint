// src/components/Task.jsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../features/taskSlice";

function Task({ task }) {
  const dispatch = useDispatch();

  // Mode édition ?
  const [isEditing, setIsEditing] = useState(false);
  // Valeur du champ en mode édition
  const [newDesc, setNewDesc] = useState(task.description);
  // Message d'erreur pendant l'édition
  const [error, setError] = useState("");

  // Sauvegarder la nouvelle description
  const handleSave = () => {
    const trimmed = newDesc.trim();

    // Même validation que pour l'ajout
    if (!trimmed) {
      setError("La description ne peut pas être vide.");
      return;
    }
    if (trimmed.length < 3) {
      setError("La description doit contenir au moins 3 caractères.");
      return;
    }
    if (trimmed.length > 120) {
      setError("La description est trop longue (max 120 caractères).");
      return;
    }

    // Dispatch vers Redux
    dispatch(editTask({ id: task.id, description: trimmed }));

    // On sort du mode édition et on efface l'erreur
    setIsEditing(false);
    setError("");
  };

  const handleCancel = () => {
    // On remet la valeur d'origine et on sort du mode édition
    setNewDesc(task.description);
    setIsEditing(false);
    setError("");
  };

  return (
    <li className="list-group-item d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2">
      <div className="d-flex align-items-center gap-2 flex-grow-1">
        {/* Checkbox pour le statut de la tâche */}
        <input
          type="checkbox"
          className="form-check-input mt-0"
          checked={task.isDone}
          onChange={() => dispatch(toggleTask(task.id))}
        />

        {/* Description ou champ d'édition */}
        <div className="flex-grow-1">
          {isEditing ? (
            <>
              <input
                type="text"
                className={`form-control form-control-sm ${
                  error ? "is-invalid" : ""
                }`}
                value={newDesc}
                onChange={(e) => {
                  setNewDesc(e.target.value);
                  if (error) setError("");
                }}
              />
              {error && (
                <div className="invalid-feedback d-block">{error}</div>
              )}
            </>
          ) : (
            <span
              className={`${
                task.isDone ? "text-decoration-line-through text-muted" : ""
              }`}
            >
              {task.description}
            </span>
          )}

          {/* Petit badge de statut */}
          <div className="mt-1">
            <span
              className={`badge rounded-pill ${
                task.isDone ? "bg-success" : "bg-secondary"
              }`}
            >
              {task.isDone ? "Terminée" : "En cours"}
            </span>
          </div>
        </div>
      </div>

      {/* Boutons d'action */}
      <div className="d-flex gap-2">
        {isEditing ? (
          <>
            <button
              type="button"
              className="btn btn-sm btn-success"
              onClick={handleSave}
            >
              Sauvegarder
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={handleCancel}
            >
              Annuler
            </button>
          </>
        ) : (
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            onClick={() => setIsEditing(true)}
          >
            Éditer
          </button>
        )}
      </div>
    </li>
  );
}

export default Task;
