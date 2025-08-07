import { Link } from "react-router-dom";
function NavBar (){
    return(
        <div>
            <Link to={'/'}>HomePage</Link>
            <Link to={'/about'}>AboutPage</Link>
            <Link to={'/users'}>Users</Link>
        </div>
    )
}

export default NavBar