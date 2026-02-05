import Link from "next/link";

type RecipeCardProps = {
  id: string;
  title: string;
  description: string;
  image: string;
  prepTime: string;
};

export default function RecipeCard({
  id,
  title,
  description,
  image,
  prepTime,
}: RecipeCardProps) {
  return (
    <Link href={`/recipes/${id}`}>
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
        <div className="h-48 w-full overflow-hidden">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>
        <div className="p-5">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
          <p className="text-gray-600 text-sm mb-4">{description}</p>

          <div className="text-sm text-gray-500">⏱ {prepTime}</div>
        </div>
      </div>
    </Link>
  );
}
