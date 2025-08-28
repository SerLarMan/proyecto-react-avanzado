import { useFavoritos } from "../../context/favoritosContext";
import PokemonList from "../../components/PokemonList/PokemonList";
import "./Favoritos.css";

function Favoritos() {
  const { favoritos } = useFavoritos();

  return (
    <main className="favoritos-container">
      <h1>Favoritos</h1>
      {favoritos.length === 0 ? (
        <p>No hay pokémon favoritos aún.</p>
      ) : (
        <PokemonList pokemons={favoritos} />
      )}
    </main>
  );
}

export default Favoritos;
