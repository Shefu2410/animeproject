import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Header() {

    let [query,setQuery]=useState("")

    let navigate=useNavigate();

    function handleSearch(){
        navigate(`/searchresults?q=${query}`)
    }

    return (
        <div>
            {/* Header Area Start */}
            <header className="large-screens">
                <div className="container-fluid">
                    <nav className="navbar navbar-expand-lg p-0">
                        <div className="collapse navbar-collapse" id="mynavbar">
                            <a href="index.html" className="navbar-brand m-0 p-0"><img alt src="../assets/media/logo.png" /></a>
                            <ul className="navbar-nav m-0">
                                <li className="menu-item"><Link to="/" >Home</Link></li>
                                <li className="menu-item"><Link to="/animes">Animes</Link></li>
                                <li className="menu-item"><Link to="/manga">Manga</Link></li>
                            


                                
                            </ul>
                            <div className="right-nav">
                                <div className="search-block">
                                    <form onSubmit={handleSearch} className="input-group search-bar">
                                        <button className="search" type="submit"><i className="far fa-search search-icon" /></button>
                                        <input type="text" placeholder="Search..." name='q' onChange={(e)=>{
                                            setQuery(e.target.value);
                                        }} required />
                                    </form>
                                </div>
                                
                            </div>
                        </div>
                    </nav>
                </div>
            </header>
            <header className="small-screen">
                <div className="container-fluid">
                    <div className="mobile-menu">
                        <div>
                            <a className="navbar-brand" href="index.html"><img alt src="../assets/media/logo.png" /></a>
                        </div>
                        <div className="hamburger-menu">
                            <div className="bar" />
                        </div>
                    </div>
                    <nav className="mobile-navar d-xl-none">
                        <ul>
                            <li><a href="index.html" className="active">Home</a></li>
                            <li><a href="anime-listing.html">Listing</a></li>
                            <li className="has-children">Detail <span className="icon-arrow" />
                                
                            </li>
                           
                        </ul>
                    </nav>
                </div>
            </header>
            {/* Header Area end */}
        </div>

    )
}

export default Header
