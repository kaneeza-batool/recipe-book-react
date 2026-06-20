import { useParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { GlobalContext } from "../context/Context.jsx";

const Details = () => {
  const { id } = useParams();

  const {
    recipeDetails,
    setRecipeDetails,
    handleAddToFavourites,
    favouritesList,
  } = useContext(GlobalContext);

  const isFavourite = favouritesList.some(
    (fav) => fav.id === recipeDetails?.id,
  );
  useEffect(() => {
    const fetchRecipeDetails = async () => {
      try {
        const response = await fetch(
          `https://forkify-api.herokuapp.com/api/v2/recipes/${id}`,
        );

        const data = await response.json();

        if (data?.data?.recipe) {
          setRecipeDetails(data.data.recipe);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchRecipeDetails();
  }, [id, setRecipeDetails]);

  return (
    <div className="w-full min-h-screen bg-gray-50 p-6">
      <div className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <img
          src={recipeDetails?.image_url}
          alt={recipeDetails?.title}
          className="w-full h-72 object-cover"
        />

        <div className="p-6 flex flex-col gap-3">
          <h2 className="text-2xl font-bold text-gray-800">
            {recipeDetails?.title}
          </h2>

          <p className="text-gray-600">{recipeDetails?.publisher}</p>

          <p className="text-gray-700 break-all">{recipeDetails?.source_url}</p>
        </div>
      </div>

      <div className="w-full max-w-4xl mx-auto mt-6 bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Ingredients
        </h3>

        <ul className="space-y-2">
          {recipeDetails?.ingredients?.map((ingredient, index) => (
            <li
              key={index}
              className="text-gray-700 mb-2 bg-gray-100 px-3 py-2 rounded-md"
            >
              <span className="font-medium">{ingredient.quantity}</span>{" "}
              <span>{ingredient.unit}</span>{" "}
              <span>{ingredient.description}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-end">
          <button
            className="bg-amber-600 hover:bg-amber-700 transition-colors text-white font-semibold py-2 px-5 rounded-lg"
            onClick={() => handleAddToFavourites(recipeDetails)}
          >
            {isFavourite ? "Remove from Favourites" : "Add to Favourites"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Details;
