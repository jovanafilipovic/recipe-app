import { recipes } from "../../../../data/recipes";
import Image from "next/image";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function RecipeDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return <p>Recipe not found</p>;
  }

  return (
    <div className="container mx-auto px-6 py-10 max-w-4xl">
      <div className="relative h-80 w-full rounded-xl overflow-hidden mb-6 shadow-md">
        <Image
          src={recipe.image}
          alt={recipe.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
        <h1 className="text-4xl font-bold text-gray-800">{recipe.title}</h1>
        <p className="text-gray-500 mt-2 sm:mt-0">⏱ {recipe.prepTime}</p>
      </div>

      <p className="text-gray-700 leading-relaxed mb-8">{recipe.description}</p>

      {recipe.ingredients && (
        <div className="bg-gray-50 p-6 rounded-lg shadow-inner mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Ingredients
          </h2>
          <ul className="list-disc list-inside text-gray-600">
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>
      )}

      {recipe.steps && (
        <div className="bg-gray-50 p-6 rounded-lg shadow-inner">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Steps</h2>
          <ol className="list-decimal list-inside text-gray-600">
            {recipe.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
