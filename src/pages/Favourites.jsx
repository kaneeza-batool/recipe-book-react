import { useContext } from "react";
import { GlobalContext } from "../context/Context.jsx";
import RecipeItem from "../components/RecipeItem.jsx";

const Favourites = () => {
  const { favouritesList } = useContext(GlobalContext);

  return (
    <div className="w-full min-h-screen bg-gray-50 p-6">
      {favouritesList && favouritesList.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center">
          {favouritesList.map((item) => (
            <RecipeItem key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="w-full h-[60vh] flex items-center justify-center">
          <p className="text-gray-500 text-lg">No favourites added yet.</p>
        </div>
      )}
    </div>
  );
};

export default Favourites;
