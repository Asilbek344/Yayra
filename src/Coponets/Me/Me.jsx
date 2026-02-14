import React from 'react'
import "./Me.css"
import Mel from "./imeges/Mel.png"
const Me = () => {
    return (
        <main>
            <section id='hr'>
                <div className="container cn-l">
                    <div className='me-1'>
                        <img src={Mel} alt="" />
                        <div className='vet'>
                            <h1>Orifjon Solijonov</h1>
                            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequuntur repellat temporibus esse, sequi possimus laudantium in quae.</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Me
