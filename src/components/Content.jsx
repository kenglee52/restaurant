import React, { useState, useEffect } from 'react';
import Image from "../assets/images/image.png"; // Assuming this path is correct
import { ReactTyped } from 'react-typed';
import Swal from 'sweetalert2';
import { motion } from 'framer-motion'; // Import for more sophisticated animations
// NOTE: You will need to install 'framer-motion' if you haven't already:
// npm install framer-motion

const Content = () => {
    const [Table, setTable] = useState([]);
    
    const textVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.2, duration: 0.5, ease: "easeOut" }
        })
    };

    const imageVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    return (
        // Added a rich background color and a subtle shadow/texture effect
        <div className='h-screen flex flex-col md:flex-row justify-evenly items-center p-10 overflow-hidden'>

            {/* --- Left Content Section (Text) --- */}
            <motion.div
                className="flex flex-col space-y-6 px-4 max-w-lg"
                initial="hidden"
                animate="visible"
            >
                {/* Title with ReactTyped */}
                <motion.h2
                    className='text-3xl md:text-4xl lg:text-5xl text-amber-500 font-extrabold mb-4 font-serif leading-tight'
                    variants={textVariants}
                    custom={0}
                >
                    <ReactTyped
                        strings={["Welcome to", "Keng Restaurant", "Book Your Table"]}
                        typeSpeed={50}
                        backSpeed={25}
                        loop
                    />
                </motion.h2>

                {/* Sub-text 1 */}
                <motion.p
                    className='text-xl md:text-2xl text-gray-200 font-light'
                    variants={textVariants}
                    custom={2}
                >
                    <span className='italic font-serif text-amber-300'>Indulge</span> in a unique culinary experience. Explore our exquisite menu crafted for your delight.
                </motion.p>

                {/* Sub-text 2 */}
                <motion.p
                    className='text-lg md:text-xl text-gray-400 font-extralight'
                    variants={textVariants}
                    custom={3}
                >
                    Fresh ingredients, passionate chefs, and an ambiance you'll love.
                </motion.p>

                {/* Order Button */}
                <motion.div
                    className="flex justify-center pt-6"
                    variants={textVariants}
                    custom={4}
                >
                    <button
                        className='cursor-pointer
                            font-bold text-xl py-4 px-8 
                            rounded-full shadow-lg 
                            bg-amber-600 text-white 
                            hover:bg-amber-500 
                            hover:shadow-amber-500/50
                            focus:outline-none focus:ring-4 focus:ring-amber-500/50
                            transition duration-500 ease-in-out 
                            transform hover:scale-[1.05] active:scale-[0.98]
                            animate-pulse-slow' // A custom animation for gentle breathing effect
                    >
                        Reserve Your Table Now
                    </button>
                </motion.div>
            </motion.div>

            {/* --- Right Image Section --- */}
            <motion.div
                className="flex justify-center mt-12 md:mt-0 md:ml-12"
                initial="hidden"
                animate="visible"
                variants={imageVariants}
            >
                <img
                    src={Image}
                    className='w-72 h-72 md:w-96 md:h-96 lg:w-md lg:h-full object-contain drop-shadow-xl animate-spin' style={{ animationDuration: "10s" }}
                    alt="Sale Product"
                />
            </motion.div>
        </div>
    );
}

export default Content;