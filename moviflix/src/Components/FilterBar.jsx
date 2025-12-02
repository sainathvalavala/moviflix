import { useDispatch } from "react-redux";
import { setSearch, setCategory } from "../features/filter/filterSlice";

function FilterBar() {
  const dispatch = useDispatch();

  return (
    <div className="d-flex gap-3 p-3 justify-content-center">
      {/* Search */}
      <input
        type="text"
        placeholder="Search..."
        style={{ padding: "8px", width: "250px" }}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />

      {/* Category Filter */}
      <select
        style={{ padding: "8px", width: "200px" }}
        onChange={(e) => dispatch(setCategory(e.target.value))}
      >
        <option value="all">All</option>
        <option value="beauty">Beauty</option>
        <option value="fragrances">Fragrances</option>
        <option value="furniture">Furniture</option>
        <option value="groceries">Groceries</option>
      </select>
    </div>
  );
}

export default FilterBar;
