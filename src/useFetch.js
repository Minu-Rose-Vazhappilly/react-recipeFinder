import { useEffect, useState } from "react"

const useFetch = (initialUrl)=>{
    const [url, setUrl] = useState(initialUrl);
    const [data,setData] = useState(null)
   useEffect(()=>{
     fetch(url).then(res=>res.json()).then(results=>{
        setData(results)
        
    })
   },[url])
    return [data,setUrl]
}
export default useFetch