import React from 'react'
import "./Cop.css"
import A from "./imeges/A.png"
import B from "./imeges/B.png"
import C from "./imeges/C.png"
import D from "./imeges/D.png"
import F from "./imeges/F.png"
import J from "./imeges/J.png"
import L from "./imeges/L.png"
const Cop = () => {
    return (
        <main>
            <section>
                <div className="container ">
                    <marquee    behavior="scroll" direction="left" >
                        <img src={A} alt="" />
                        <img src={B} alt="" />
                        <img src={C} alt="" />
                        <img src={D} alt="" />
                        <img src={F} alt="" />
                        <img src={J} alt="" />
                        <img src={L} alt="" />
                    </marquee>
                </div>
            </section>
        </main>
    )
}

export default Cop
