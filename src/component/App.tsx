import React, { useEffect, useState } from "react";
import Item from "./Item";

export type Product = {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  thumbnail: string;
};

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(18); // số sản phẩm mỗi trang
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const skip = (page - 1) * limit;
      const res = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
      );
      const data = await res.json();
      setProducts(data.products);
      setTotal(data.total);
      setLoading(false);
    };
    fetchProducts();
  }, [page, limit]);

  const sortedProducts = [...products].sort((a, b) => {
    switch (sort) {
      case "lowToHigh":
        return a.price - b.price;
      case "highToLow":
        return b.price - a.price;
      case "discount":
        return b.discountPercentage - a.discountPercentage;
      default:
        return a.id - b.id;
    }
  });

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Danh sách sản phẩm</h1>

      {/* Sort */}
      <div className="mb-4">
        <label className="mr-2">Sắp xếp:</label>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="default">Mặc định</option>
          <option value="lowToHigh">Giá thấp đến cao</option>
          <option value="highToLow">Giá cao đến thấp</option>
          <option value="discount">Giảm giá nhiều</option>
        </select>
      </div>

      {/* Products */}
      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <div className="container row row-cols-1 row-cols-md-3">
          {sortedProducts.map((p) => (
            <Item {...p} />
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Trước
        </button>
        {Array.from({ length: totalPages }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setPage(idx + 1)}
            className={`px-3 py-1 border rounded ${
              page === idx + 1 ? "bg-blue-500 text-white" : ""
            }`}
          >
            {idx + 1}
          </button>
        ))}
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Sau
        </button>
      </div>
    </div>
  );
};

export default ProductList;
