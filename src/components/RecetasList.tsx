import type { PropsLista } from "../models/PropsLista";
import RecetasCard from "./RecetasCard";

const RecetasList = ({ cantidadrecetas }: PropsLista) => {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {cantidadrecetas.map((receta) => (
        <RecetasCard key={receta.name} receta={receta} />
      ))}
    </div>
  );
};

export default RecetasList;
