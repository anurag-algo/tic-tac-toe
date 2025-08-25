import React from 'react'
import { useState } from 'react';


function Square(propes) {
    // function handleClick() {
    //     // console.log({ propes })
    // }
    return (
        <div>
            <button onClick={propes.onClick} className='
             border border-red-500 w-[100px]  h-[100px] bg-gray-400 text-2xl'>{propes.value}</button>
        </div>
    )
}

export default Square
