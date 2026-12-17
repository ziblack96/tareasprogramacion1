import type { Recetamodal } from "./Receta";

export interface RecetaResponse {
  recipes: Recetamodal[];
  total: number;
  skip: number;
  limit: number;
}
