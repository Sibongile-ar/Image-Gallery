import { sculptureList } from "./api/Data";
import { useState } from "react";

export default function Galley(){
const [index, setIndex]=useState(0);

function handleClick(){
    setIndex(index + 1);
}

function previous(){
    setIndex(index - 1);
}

let sculpture = sculptureList[index]

    return(
        <>
        <button onClick={handleClick}>Next</button>

        <h2><i>{sculpture.name}</i>
        by <strong>{sculpture.name}</strong>

        </h2>

        <h3>
({index + 1} of {sculptureList.length})
        </h3>
        <img src={sculpture.url} alt={sculptureList.alt}/>
        <p>{sculpture.description}</p>
        
                     <button onClick={previous}>Previous</button>

        </>
    )

}