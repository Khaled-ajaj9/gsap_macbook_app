
import { navLinks } from "../constanse";

const NavBar = () => {
  return (
   <header className="px-10 py-4 ">
    <nav>
        <img src='/logo.svg' alt='Apple'/>

        <ul>
            {navLinks.map(({label}) => (
                <li key={label}>
                    <a href={label}>{label}</a>
                </li>
            ))}
            </ul>
            <div className="flex-center gap-3">
                <button>
                <img src ='/search.svg' alt="Search"/>
                </button> 
                <button>
                <img src ='/cart.svg' alt="Search"/>
                </button> 
            </div>
    </nav>
</header>  )
};

export default NavBar;