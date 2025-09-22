import Image from "next/image";

export default function RecipesPage() {
  return (
    <div className="p-8 text-center">
      <h1 className="mb-6 text-3xl font-bold">Our Recipes</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div>
          <Image
            src="/images/pasta.jpg"
            alt="Pasta"
            width={400}
            height={250}
            className="mb-2 rounded-lg shadow-md"
          />
          <p className="font-semibold">Creamy Pasta</p>
        </div>
        <div>
          <Image
            src="/images/salad.jpg"
            alt="Salad"
            width={400}
            height={250}
            className="mb-2 rounded-lg shadow-md"
          />
          <p className="font-semibold">Fresh Salad</p>
        </div>
        <div>
          <Image
            src="/images/cake.jpg"
            alt="Cake"
            width={400}
            height={250}
            className="mb-2 rounded-lg shadow-md"
          />
          <p className="font-semibold">Chocolate Cake</p>
        </div>
      </div>
    </div>
  );
}
