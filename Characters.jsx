import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Characters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const res = await fetch(
          "https://rickandmortyapi.com/api/character"
        );

        const data = await res.json();
        setCharacters(data.results);
      } catch (err) {
        setError("Failed to load characters");
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      {characters.map((char) => (
        <Link to ={`/characters/${char.id}`} key={char.id} className="bg-gray-200 p-3 rounded">
          <img src={char.image} alt={char.name} />
          <h2>{char.name}</h2>
        </Link>
      ))}
    </div>
  );
}

export default Characters;