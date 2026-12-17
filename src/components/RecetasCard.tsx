import type { Props } from "../models/Props";

const RecetasCard = ({ receta }: Props) => {
  return (
    <article className="flex flex-col overflow-hidden border rounded-2xl bg-white shadow-sm border-slate-200">
      <img
        src={receta.image}
        alt={receta.name}
        className="w-full bg-slate-200 object-contain p-4"
      />

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2>{receta.name}</h2>
        <div>
          <span>{receta.ingredients}</span>
          <span>{receta.instructions}</span>
        </div>
        <div>
          <p>{receta.prepTimeMinutes}</p>
          <p>{receta.cookTimeMinutes}</p>
          <span>{receta.difficulty}</span>
          <span>{receta.cuisine}</span>
          <p>{receta.caloriesPerServing}</p>
          <p>{receta.rating}</p>
        </div>
      </div>
    </article>
  );
};

export default RecetasCard;
    