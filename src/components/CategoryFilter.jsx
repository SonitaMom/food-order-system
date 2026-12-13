import React from "react"
import { Dropdown, DropdownItem } from "react-bootstrap"
import Link from "@mui/material/Link"
function CategoryFilter({category,setCategory}){

    const categories =[
        {label:"All", value:"All"},
        { label: "Favorites", value: "Favorites" },  
    ];
    
    return(
        <>
            <div className="category-filter d-flex align-items-center justify-content-center gap-1">
                {categories.map((c)=>(
                    <button key={c.value} className={`cate-items ${category === c.value ? "active" : ""}`} onClick={()=>setCategory(c.value)}>
                        {c.label}
                    </button>
                ))}
                
                <select name="" id="" className="cate-items" value={["Rice","Noodle","Fast Food"].includes(category)?category:""}
                onChange={(e)=>e.target.value && setCategory(e.target.value)}>
                    <option value="">Others</option>
                    <option value="Rice">Rice</option>
                    <option value="Noodle">Noodle</option>
                    <option value="Fast Food">Fast Food</option>
                    <option value="Drink">Drink</option>
                    <option value="Snack">Snack</option>
                </select>
            </div>
        </>
    )
}

export default CategoryFilter