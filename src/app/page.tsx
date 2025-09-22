import Image from "next/image";

export default function HomePage() {
  return (
    <div className="text-center">
      <h1 className="mb-6 text-4xl font-bold">Welcome to Tasty Recipes</h1>
      <Image
        src="/images/chef.jpg"
        alt="Chef"
        width={800}
        height={400}
        className="mx-auto mb-6 rounded-lg shadow-lg"
      />
      <p className="text-lg text-gray-700">
        Discover delicious recipes, cooking tips, and culinary inspiration to make your meals special.
      </p>
    </div>
  );
}
