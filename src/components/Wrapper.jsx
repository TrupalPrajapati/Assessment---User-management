import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Header from './container/Header'
import Footer from './container/Footer'

const Wrapper = () => {

    return (
        <div>
            <div
                className={`sticky bg-white top-0 z-50 transition-all duration-300 ease-in-out`}
            >
                <Header />
            </div>

            {/* here the dynamically components are loads based on user actions */}
            <div>
                <Outlet />
            </div>

            {/*  */}
            <div
                className={` bg-white transition-all duration-300 ease-in-out`}
            >
                <Footer />
            </div>
        </div>
    )
}

export default Wrapper