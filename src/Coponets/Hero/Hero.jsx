import React from 'react'
import "./Hero.css"
import Gup from "./imeges/Gup.png"
const Hero = () => {
    return (
        <main>
            <section id='hero'>
                <div className="container hero-cn">
                    <div className='tex-hero'>
                        <h1>Ulgurji <br /> narxlarda <br /> <span>vositalar</span></h1>
                        <button className='btn-1'>Buyurtma berish</button>
                    </div>
                    <img className='het' src={Gup} alt="" />
                </div>
            </section>
        </main>
    )
}

export default Hero
