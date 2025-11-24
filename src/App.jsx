// src/App.jsx
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {
  return (
    <div className="app-bg d-flex align-items-center justify-content-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Carte principale Bootstrap */}
            <div className="card shadow-lg border-0 rounded-4 my-4">
              <div className="card-body p-4 p-md-5">
                <h1 className="text-center mb-4 fw-bold text-primary">
                  ToDo App – Redux
                </h1>
                <p className="text-center text-muted mb-4">
                  Gérez vos tâches, filtrez par statut, éditez-les facilement.
                </p>

                {/* Formulaire d'ajout */}
                <AddTask />

                <hr className="my-4" />

                {/* Liste + filtres */}
                <ListTask />
              </div>
            </div>

            <p className="text-center text-muted small mb-3">
              Checkpoint Redux – Amine Dab
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
