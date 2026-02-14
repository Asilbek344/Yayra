import React from 'react'
import "./Input.css"
const Input = () => {
    return (
        <main>
            <section id='in'>
                <div className="container inp ">
                    <div className='kl'>
                        <h1>Track your crytpo
                            portfolio on the
                            best way possible</h1>
                        <p>Mean if he they been no hold mr. Is at much do made. Latter person am secure of estate genius at.</p>
                    </div>
                    <div className='ls'>
                        <input className='put-1' placeholder='Full Name' type="name" />
                        <input className='put-2' placeholder='Phone' type="number" />
                        <button className='by'>sent</button>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Input
