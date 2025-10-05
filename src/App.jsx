import React from 'react';
import Navbar from './components/Navbar';
import Content from './components/Content';
import About from './components/About';
import Services from './components/Service';
import Contact from './components/Contact';

const App = () => {
  return (
    <div className='relative h-full w-full'>
       <div className="absolute inset-0 z-0 h-screen">
          <img src="https://t4.ftcdn.net/jpg/02/94/26/33/360_F_294263329_1IgvqNgDbhmQNgDxkhlW433uOFuIDar4.jpg" className='w-screen h-screen object-cover' alt="" />
       </div>
       <div className="absolute inset-0 z-10 h-screen backdrop-blur-sm bg-black/85"></div>
       <div className="relative z-20 h-screen flex flex-col">
        <Navbar/>
        <Content/>
       </div>
       <About/>
       <Services/>
       <Contact/>
    </div>
  );
}

export default App;
