import { sponsors } from "../../../data/schema";

export const Sponsored = () => {
  return (
    <section id="sponsored" className="px-10 py-10 bg-gray-100">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {sponsors.map((sp, index) => (
          <img key={index} src={sp.url} alt={sp.name} className="w-full h-16" />
        ))}
      </div>
    </section>
  );
};
