import { useEffect, useState } from "react";
import { getCategories } from "../services/postService";

interface CategoriesState {
  categories: string[];
  isLoading: boolean;
  error: boolean;
}

/** Post categories as defined by the server (cached after the first fetch). */
export const useCategories = (): CategoriesState => {
  const [state, setState] = useState<CategoriesState>({
    categories: [],
    isLoading: true,
    error: false,
  });

  useEffect(() => {
    let active = true;
    getCategories()
      .then((categories) => {
        if (active) setState({ categories, isLoading: false, error: false });
      })
      .catch(() => {
        if (active) setState({ categories: [], isLoading: false, error: true });
      });
    return () => {
      active = false;
    };
  }, []);

  return state;
};
