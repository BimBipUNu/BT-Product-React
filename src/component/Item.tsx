import type { Product } from "./App";

export default function Item(p: Product) {
  return (
    <div key={p.id} className="col">
      <img
        src={p.thumbnail}
        alt={p.title}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="text-sm font-semibold mt-2">{p.title}</h2>
      <p className="text-red-600 font-bold">${p.price}</p>
      <p className="text-gray-500 text-sm">Giảm {p.discountPercentage}%</p>
    </div>
  );
}
