import React from 'react'
import "./Our.css"
import Vet from "./imeges/Vet.png"
import Acs from "./imeges/Acs.png"
const Our = () => {
    return (
        <main>
            <section id='our'>
                <div className="container car-cn">
                    <div className="card-1">
                        <img className='b' src={Vet} alt="" />
                        <h1>Believing neglected so so allowance existence departure.</h1>
                        <p>Blessing welcomed ladyship she met humoured sir breeding her. Six curiosity day assurance bed necessary.</p>
                    </div>
                    <div className="card-1">
                        <img className='b' src={Vet} alt="" />
                        <h1>Believing neglected so so allowance existence departure.</h1>
                        <p>Blessing welcomed ladyship she met humoured sir breeding her. Six curiosity day assurance bed necessary.</p>
                    </div>
                    <div className='sed'>
                        <div className='bm'>
                            <img src={Acs} alt="" />
                            <p>Partiality on or continuing in particular principles</p>

                        </div>
                        <hr />

                        <div className='bm'>
                            <img src={Acs} alt="" />
                            <p>Partiality on or continuing in particular principles</p>

                        </div>
                        <hr />

                        <div className='bm'>
                            <img src={Acs} alt="" />
                            <p>Partiality on or continuing in particular principles</p>

                        </div>
                        <hr />
                        <div className='bm'>
                            <img src={Acs} alt="" />
                            <p>Partiality on or continuing in particular principles</p>

                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Our
