import React from "react";


const Search = ({onSearch}) => {

const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(e.target.search.value); // Modificando el estado de Value
  };

  return (
    <section>
      <h2>Search Pokemon</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Search..." />
        <button>Search</button>
      </form>
    </section>
  );
};

export default Search;
