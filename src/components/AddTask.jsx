// src/components/AddTask.jsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/taskSlice";

function AddTask() {
  const dispatch = useDispatch();

  // Champ de texte de la nouvelle tâche
  const [text, setText] = useState("");
  // Message d'erreur pour l'utilisateur
  const [error, setError] = useState("");

  // Vérification et ajout d'une nouvelle tâche
  const handleAdd = () => {
    const trimmed = text.trim();

    // 1) Champ vide ou que des espaces
    if (!trimmed) {
      setError("Veuillez saisir une description de tâche.");
      return;
    }

    // 2) Description trop courte
    if (trimmed.length < 3) {
      setError("La description doit contenir au moins 3 caractères.");
      return;
    }

    // 3) Description trop longue (sécurité UI)
    if (trimmed.length > 120) {
      setError("La description est trop longue (max 120 caractères).");
      return;
    }

    // Si tout va bien, on ajoute la tâche via Redux
    dispatch(addTask(trimmed));

    // On nettoie le champ et l'erreur
    setText("");
    setError("");
  };

  // Permet d'ajouter avec la touche Entrée
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // évite le submit par défaut
      handleAdd();
    }
  };

  return (
    <div className="mb-3">
      <label htmlFor="newTask" className="form-label fw-semibold">
        Nouvelle tâche
      </label>
      <div className="input-group">
        <input
          id="newTask"
          type="text"
          className={`form-control ${error ? "is-invalid" : ""}`}
          placeholder="Ex : Réviser le cours Redux..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            // Effacer l'erreur dès que l'utilisateur retape
            if (error) setError("");
          }}
          onKeyDown={handleKeyDown}
        />
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleAdd}
        >
          Ajouter
        </button>
      </div>
      {/* Message d'erreur en-dessous du champ */}
      {error && <div className="invalid-feedback d-block">{error}</div>}
      <div className="form-text">
        Évitez les descriptions trop courtes ou trop longues.
      </div>
    </div>
  );
}

export default AddTask;
