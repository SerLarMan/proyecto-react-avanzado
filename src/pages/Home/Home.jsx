import { useReducer, useEffect, useCallback, useMemo } from "react";
import useFetchPokemons from "../../customHooks/useFetchPokemons";
import PokemonList from "../../components/PokemonList/PokemonList";
import Header from "../../components/Header/Header";
import "./Home.css";

const initialState = {
  pokemons: [],
  loading: true,
  search: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_POKEMONS":
      return { ...state, pokemons: action.payload };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    default:
      return state;
  }
}

function Home() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { pokemons, loading } = useFetchPokemons();

  useEffect(() => {
    dispatch({ type: "SET_POKEMONS", payload: pokemons });
    dispatch({ type: "SET_LOADING", payload: loading });
  }, [pokemons, loading]);

  const setSearch = useCallback(
    (value) => {
      dispatch({ type: "SET_SEARCH", payload: value });
    },
    [dispatch]
  );

  const filtered = useMemo(() => {
    return state.pokemons.filter((p) =>
      p.name.toLowerCase().includes(state.search.toLowerCase())
    );
  }, [state.pokemons, state.search]);

  return (
    <main className="home-container">
      <Header search={state.search} setSearch={setSearch} />

      {loading ? (
        <p className="loading-text">Cargando Pokémon...</p>
      ) : (
        <PokemonList pokemons={filtered} />
      )}
    </main>
  );
}

export default Home;
