const Short = ({ setSortTerm }) => {
  function Sort(event) {
    setSortTerm(event.target.value);
  }

  return (
    <div className="short border border-gray-300 rounded-md p-1 px-4">
      <select
        name="sort"
        id="sort-select"
        defaultValue=""
        onChange={Sort}
        className="bg-gray-200 text-gray-600 placeholder:text-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md p-1 px-4"
      >
        <option value="" disabled>-- Sort products --</option>
        <option value="name-asc">Name: A to Z</option>
        <option value="name-desc">Name: Z to A</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  );
};

export default Short;
