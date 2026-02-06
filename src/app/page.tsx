import RecipeCard from "@/components/RecipeCard";
import { recipes } from "../../data/recipes";

export default function Home() {
  return (
    <div className="container mx-auto px-6 py-10">
      <section className="mb-10 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Discover new recipes
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Browse simple and delicious recipes you can cook at home.
        </p>
      </section>

      {/* Recipes grid */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              id={recipe.id}
              title={recipe.title}
              description={recipe.description}
              image={recipe.image}
              prepTime={recipe.prepTime}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
