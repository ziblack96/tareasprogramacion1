import RecetasList from "./components/RecetasList";
import useReceta from "./hooks/useReceta";

function App() {
  const { recetas, cargando, error } = useReceta();

  return (
    <div className="min-h-screen bg-slate-200">
      <main>
        <h1 className="text-center font-semibold mb-6 text-slate-900">
          Lista de Recetas
        </h1>

        {cargando && <p className="text-slate-500"> Cargando Recetas ... </p>}
        {error && <p className="text-red-400"> Ocurrio un error: {error}</p>}
        {!cargando && !error && <RecetasList cantidadrecetas={recetas} />}
      </main>
    </div>
  );
}

export default App;
