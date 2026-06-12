"use client"
import {useParams} from "next/navigation";


import React from 'react'

function ProductIdSlugPage() {
    const params = useParams();
    console.log(params);
    return (
        <div>ProductIdSlugPage
        <h1> params id : {params.id}</h1>
        <h2> params slug : {params.slug}</h2>
        </div>
    )
}

export default ProductIdSlugPage
