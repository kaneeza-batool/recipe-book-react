import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const GlobalContext = createContext();

function GlobalState({ children }) {
  const [searchParams, setSearchParams] = useState("");
  const [loading, setLoading] = useState(false);
  const [recipeList, setRecipeList] = useState([]);
  const [recipeDetails, setRecipeDetails] = useState(null);
  const [favouritesList, setFavourites] = useState([]);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchParams}`,
      );

      const data = await response.json();

      if (data?.data?.recipes) {
        setRecipeList(data.data.recipes);
        navigate("/");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
      setSearchParams("");
    }
  }

  function handleAddToFavourites(recipe) {
    const isAlreadyFavourite = favouritesList.some(
      (fav) => fav.id === recipe.id,
    );

    if (isAlreadyFavourite) {
      setFavourites(favouritesList.filter((fav) => fav.id !== recipe.id));
    } else {
      setFavourites([...favouritesList, recipe]);
    }
  }

  return (
    <GlobalContext.Provider
      value={{
        searchParams,
        loading,
        recipeList,
        recipeDetails,
        favouritesList,
        setRecipeDetails,
        setSearchParams,
        handleSubmit,
        handleAddToFavourites,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}

export default GlobalState;
