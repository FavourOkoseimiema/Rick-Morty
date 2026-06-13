import { Link } from "react-router-dom"


function NavBar (){
    return(
        <nav className="flex gap-6 p-3 bg-slate-800 text-white">
            <Link to ="/">Home</Link>
<Link to ="/characters" className="bg-blue-500 text-white px-6 py-2 rounded-1g">View Characters</Link>
        </nav>
    )
}
export default NavBar

