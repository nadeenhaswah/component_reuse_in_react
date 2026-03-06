import { Link } from "react-router-dom";

export function Navbar(){
    return (
        <>
            <header className="w-full h-20 bg-[#6a3f4a] mb-5">
                <ul className=" flex items-center justify-center gap-10 h-full text-white text-2xl font-light font-serif"> 
                    <li>
                        <Link to='/'>Home</Link>
                    </li>
                    <li>
                        <Link to='/employees'>Employees</Link>
                    </li>
                </ul>
            </header>
        </>
    )
}