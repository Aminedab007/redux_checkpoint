// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./features/taskSlice";

// Création du store global Redux
const store = configureStore({
  reducer: {
    tasks: tasksReducer, // le slice "tasks"
  },
});

export default store;
