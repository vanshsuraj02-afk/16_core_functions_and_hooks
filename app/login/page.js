"use client"
import React from 'react'
import {useRouter} from "next/navigation";

function Login() {

    const router = useRouter()
    const handleClick = ()=>{
        router.push("/products")
    }


    return (
        <div>
            <div>Login</div>
            <button onClick={handleClick}>Go to Products</button>
        </div>
    )
}

export default Login
