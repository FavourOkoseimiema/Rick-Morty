import { Link } from "react-router-dom";

function NotFound() {
    return(
        <div className="flex gap-10 justify-center items-center"> <span className="text-red-500 text-3xl font-bold">404</span>
        <h1 className="text-black text-center text-xl">There is a problem with your request</h1>

        <Link
  to="/"
  className="text-blue-500"> Home
</Link>
        </div>
    )
}

export default NotFound