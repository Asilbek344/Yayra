import React from 'react'
import "./Card.css"
import Vic from "./imeges/Vic.png"


const Card = () => {
    return (
        <main>
            <section id='Cards'>
                <h1 className='m'>We help your business grow faster.</h1>
                <p className='n'>Why kept very ever home mrs. Considered sympathize ten uncommonly occasional assistance sufficient.</p>
                <div className="container cards">
                    <div className="card">
                        <img src={Vic} alt="" />
                        <h1>Supurgilar</h1>
                        <p>Letter of on become he tended active enable to. Vicinity relation sensible sociable surprise screened no up as.</p>
                        <h2>rade more </h2>
                    </div>
                    <div className="card">
                        <img src={Vic} alt="" />
                        <h1>Supurgilar</h1>
                        <p>Letter of on become he tended active enable to. Vicinity relation sensible sociable surprise screened no up as.</p>
                        <h2>rade more </h2>
                    </div>

                    <div className="card">
                        <img src={Vic} alt="" />
                        <h1>Supurgilar</h1>
                        <p>Letter of on become he tended active enable to. Vicinity relation sensible sociable surprise screened no up as.</p>
                        <h2>rade more </h2>
                    </div>
                
                </div>
                    <div className='nm'>
                        <button className='btn-4'>More About Categories</button>
                    </div>
            </section>
        </main>
    )
}

export default Card
