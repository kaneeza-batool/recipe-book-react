import { Link } from "react-router-dom";

const RecipeItem = ({ item }) => {
  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-200 hover:scale-[1.02] hover:shadow-xl">
      <img
        src={item?.image_url}
        alt={item?.title}
        className="w-full h-52 object-cover"
      />

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-1">
          {item?.title}
        </h3>

        <p className="text-sm text-gray-500 mb-4">{item?.publisher}</p>

        <Link
          to={`/recipe-item/${item?.id}`}
          className="inline-block font-medium text-amber-600 hover:text-amber-800 transition-colors duration-200"
        >
          View Recipe →
        </Link>
      </div>
    </div>
  );
};

export default RecipeItem;
