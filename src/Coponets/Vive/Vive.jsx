import React from 'react'
import "./Vive.css"
import { BsDownload } from "react-icons/bs";
import { GrView } from "react-icons/gr";

const Vive = () => {
    return (
        <main>
            <section id='viv'>
                <div className="container vi-cn">
                    <h1>Download our catalog  free trail to view and order today!</h1>
                    <p>End-to-end payments and financial management in a single solution.</p>
                    <div className='butl'>
                        <button className='btn-5'> <BsDownload /> Download</button>
                        <button className='btn-6'> <GrView /> View</button>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Vive
