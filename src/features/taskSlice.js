// src/features/tasksSlice.js
import { createSlice, nanoid } from "@reduxjs/toolkit";

// État initial : quelques tâches de démo + filtre par défaut
const initialState = {
  tasks: [
    { id: 1, description: "Apprendre Redux", isDone: false },
    { id: 2, description: "Réaliser le checkpoint ToDo", isDone: true },
  ],
  filter: "all", // "all" | "done" | "not"
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    // ➜ Ajouter une tâche
    addTask: {
      // reducer : modifie le state
      reducer(state, action) {
        state.tasks.push(action.payload);
      },
      // prepare : permet de préparer le payload
      prepare(description) {
        return {
          payload: {
            id: nanoid(), // id unique
            description,
            isDone: false, // une nouvelle tâche n'est pas terminée
          },
        };
      },
    },

    // ➜ Inverser le statut d'une tâche (done / not done)
    toggleTask(state, action) {
      const id = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        task.isDone = !task.isDone;
      }
      // Si l'id n'existe pas, on ne fait rien (évite les erreurs)
    },

    // ➜ Éditer la description d'une tâche
    editTask(state, action) {
      const { id, description } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        task.description = description;
      }
      // Si la tâche n'est pas trouvée, on ignore
    },

    // ➜ Changer le filtre global ("all" | "done" | "not")
    setFilter(state, action) {
      const allowedFilters = ["all", "done", "not"];
      // Protection : si filtre invalide, on repasse à "all"
      state.filter = allowedFilters.includes(action.payload)
        ? action.payload
        : "all";
    },
  },
});

export const { addTask, toggleTask, editTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;
