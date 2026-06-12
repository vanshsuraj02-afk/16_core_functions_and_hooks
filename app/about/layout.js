import React from 'react'
import Navigation from "../../Components/Navigation";

function AboutLayout({ children }) {
    return (
        <div className="pt-20">
            <Navigation />
            {children}
        </div>
    )
}

export default AboutLayout
