import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import Search from "./Search";
import PokemonList from "./PokemonList";



const SearchContainer = () => {
  // Guardamos el dato a buscar
  const [searchValue, setSearchValue] = useState("pikachu");
  // Guardamos la respuesta de la API
  const [pokemon, setPokemon] = useState([]);
  useEffect(() => {
    async function fetchWeather() {
      const API_KEY = import.meta.env.VITE_API_KEY;
      try {
        const res = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/${searchValue}`
        );
        const json = res.data;
        setPokemon(json);
      } catch (e) {
        console.log(e);
        setPokemon([]);
      }
    }
    fetchWeather();
  }, [searchValue]);
  const handleSearch = (pokemonName) => {
    setSearchValue(pokemonName);
  };


  return <section>
    <Search handleSearch={handleSearch} />
    <PokemonList data={pokemon} />
  </section>;
};

export default SearchContainer;
