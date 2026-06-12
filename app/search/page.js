"use client"
import React from 'react'
import {useSearchParams} from "next/navigation";

function SearchPage() {
    const searchParams = useSearchParams();
    const query = searchParams.get("q");
    const category = searchParams.get("category");
    const page = searchParams.get("page");

    // for all params
    const allParams = Array.from(searchParams.entries());
    console.log(allParams);
    return (
        <div>
            <h1> Query : {query} </h1>
            <h2> Category : {category} </h2>
            <h3> Page : {page} </h3>
        </div>
    )
}

export default SearchPage
