import { Link } from "react-router-dom";

function Home() {
    return(
        <div className="text-center p-10">
            <h1 className="text-5xl font-bold mb-5">Ricky and Morty Explorer</h1>
            <p className="mb-6">Browse characters from the Ricky and Morty World through their official API</p>

            <Link
  to="/characters"
  className="bg-blue-500 text-white px-4 py-2 rounded"
>
  View Characters
</Link>
        </div>
    )
}

export default Home