import { useState,useEffect } from "react"
import { useParams, Link } from "react-router-dom"

function Details(){
        const {id} = useParams();
        const [character,setCharacter]=useState(null);
        const[loading,setLoading]=useState(true)

        useEffect(() => {
            fetch (`https://rickandmortyapi.com/api/character/${id}`)
            .then (res=> res.json())
            .then(data=>{
                setCharacter(data);
                setLoading(false);
            })
        },[id]);

        if (loading) return <p className=" text-black text-center" >Loading...</p>;
        if(!character) return <p className="text-center text-bold">It seems this character is not in our list</p>

        return(
            <div className="p-6 max-w-md mx-auto "> 
                <Link to ="/characters" className="text-blue-500">Back to Characters</Link>
                <img src={character.image} alt={character.name}className="rounded-lg mt-3"/>
                <h1 className="text-2xl font-bold mt-4">{character.name}</h1>
                <p>Status:{character.status}</p>
                <p>Species:{character.species}</p>
                <p>Origin:{character.origin.name}</p>
                <p>Location:{character.location.name}</p>
                <p>Gender:{character.gender}</p>
            </div>
        )
}
export default Details