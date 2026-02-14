import React from 'react'
import "./App.css"
import Header from './Coponets/Header/Header'
import Hero from './Coponets/Hero/Hero'
import Cop from './Coponets/Comoniya/Cop'
import Blog from './Coponets/Blog/Blog'
import Desin from './Coponets/Desin/Desin'
import Cards from './Coponets/Cards/Card'
import Av from './Coponets/Av/Av'
import Me from './Coponets/Me/Me'
import Vive from "./Coponets/Vive/Vive"
import Our from './Coponets/Our/Our'
import  Input from "./Coponets/Input/Input"
import Footer from "./Coponets/Footer/Footer"
const App = () => {
    return (
        <>
            <div>
                <Header />
                <Hero />
                <Cop />
                <Blog/>
                <Desin/>
                <Cards/>
                <Av/>
                <Me/>
                <Vive/>
                <Our/>
                <Input/>
                <Footer/>
            </div>
        </>
    )
}

export default App
