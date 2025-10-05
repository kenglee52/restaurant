import React from 'react';
import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showMenuList, setShowMenuList] = useState([]);
    const menuList = [
        { id: 1, name: "Home" },
        { id: 2, name: "About Us" },
        { id: 3, name: "Service" },
        { id: 4, name: "Contact" },
    ]
    const fetchMenu = () => {
        setShowMenuList(menuList);
    }
    useEffect(() => {
        fetchMenu();
    }, []);
    return (
        <div className='p-2'>
            <nav className='text-white py-3 px-6 border-2 border-white/20 bg-white/ backdrop-blur-lg rounded-4xl'>
                <div className="container mx-auto flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-amber-900 flex items-center">
                        <p className="text-xl">My Logo</p>
                    </div>
                    <ul className='text-lg hover:cursor-pointer hidden md:flex space-x-8'>
                        {showMenuList.map((menu) => (
                            <li className='hover:text-amber-300 hover:scale-105 transition transform duration-300' key={menu.id}>{menu.name}</li>
                        ))}
                    </ul>
                    <button className='flex md:hidden p-2 rounded-lg border-2 hover:scale-105 transition transform duration-300 hover:cursor-pointer'
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <Menu></Menu>
                    </button>
                </div>
                {isOpen && (
                    <div className="md:hidden text-md space-y-4 mt-4 p-2">
                        {showMenuList.map((x) =>(
                            <a href="" className='block hover:text-amber-300' key={x.id}>{x.name}</a>
                        ))}
                    </div>
                )}
            </nav>
        </div>
    );
}

export default Navbar;
