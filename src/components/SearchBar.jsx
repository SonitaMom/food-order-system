import React, { useState } from "react"
import CategoryFilter from "./CategoryFilter"
function SearchBar({search, setSearch, category, setCategory}){

    
    
    return(
        <>
        <div className="search-bar">
            <input type="text" placeholder="Search food menu..." value={search} onChange={(e)=>setSearch(e.target.value)}/>
            <CategoryFilter category={category} setCategory={setCategory}/>
        </div>
        </>
    )
}

export default SearchBar