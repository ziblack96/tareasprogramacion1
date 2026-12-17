import { useState, useEffect } from "react";
import axios from "axios";
import type { Recetamodal } from "../models/Receta";
import type { RecetaResponse } from "../models/RecetaResponse";

const API_URL = "https://dummyjson.com/recipes?limit=10";

const useReceta = () => {
  const [recetas, setRecetas] = useState<Recetamodal[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const consultarRecetas = async () => {
      try {
        const { data } = await axios.get<RecetaResponse>(API_URL);
        setRecetas(data.recipes);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setCargando(false);
      }
    };
    consultarRecetas();
  }, []);
  return {
    recetas,
    cargando,
    error,
  };
};

export default useReceta;
