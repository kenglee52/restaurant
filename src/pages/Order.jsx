import React from 'react';
import { Search } from 'lucide-react';

const Order = () => {
    return (
        <div className='relative w-full h-full'>
            <div className="absolute h-screen inset-0 z-0 bg-gradient-to-t from-amber-900 via-amber-950 to-black"></div>
            <div className="relative z-10 h-screen">
                <div className="flex flex-col lg:flex-row p-5 gap-3">
                    <div className="basis-[60%] rounded-xl p-3 border border-white/20 bg-gray-900">
                        <div className="relative w-full mb-4">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500 w-5 h-5 pointer-events-none" />
                            <input
                                className="pl-10 p-3 rounded-2xl border border-amber-500 w-full bg-white/5 focus:outline-none text-white text-md lg:text-lg placeholder-gray-400"
                                placeholder="Search your menu here"
                                type="text"
                            />
                        </div>
                        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/e/e0/RestaurantBrands-logo.svg/1200px-RestaurantBrands-logo.svg.png" className='rounded-2xl border-teal-600 border-3' alt="" />
                        <div className="flex flex-col">
                            <p className='mt-5 p-3 text-lg text-white font-serif font-bold'>Category</p>
                            <div className="flex gap-4 md:gap-8 overflow-x-auto scrollbar-thin scrollbar-thumb-amber-500 scrollbar-track-gray-800 flex-nowrap">
                                <button className='rounded-2xl px-3 py-2 border border-white text-white cursor-pointer'>All</button>
                                <button className='rounded-2xl px-3 py-2 border border-white text-white cursor-pointer'>Noudle</button>
                                <button className='rounded-2xl px-3 py-2 border border-white text-white cursor-pointer'>Rice</button>
                                <button className='rounded-2xl px-3 py-2 border border-white text-white cursor-pointer'>Meat</button>
                                <button className='rounded-2xl px-3 py-2 border border-white text-white cursor-pointer'>Water</button>
                            </div>
                        </div>
                        <hr className='text-white mt-3' />
                    </div>

                    {/* Right */}
                    <div className="basis-[40%] rounded-xl p-3 border border-white/20 bg-gray-900">
                        {/* Right Content */}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Order;
