import { ITEMS_PER_PAGE } from "../constants";

function Pagination({ total, currentPage, setCurrentPage }) {
  const pages = Math.ceil(total / ITEMS_PER_PAGE);

  return (
    <div className="pagination">
      {[...Array(pages)].map((_, i) => (
        <button
          key={i}
          className={currentPage === i + 1 ? "active" : ""}
          onClick={() => setCurrentPage(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}

export default Pagination;