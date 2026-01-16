import React, { createContext, useState } from 'react'
  
export const searchContext = createContext("")


function SearchContextShare({children}) {
      //Global state
    const[searchKey,setSearchKey]=useState("")
  return (
    // provide context using provider
    <searchContext.Provider value={{searchKey,setSearchKey}}>
        {
            children
        }
      
    </searchContext.Provider>
  )
}

export default SearchContextShare
