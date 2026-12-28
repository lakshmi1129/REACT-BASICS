import { useEffect, useState } from "react"

const useFetch = async (url)=>{
    const [data,setData] = useState([])

    useEffect(()=>{
        fetch(url).then(output=>{
            output.json().then(res=>{
                setData(res)
            })
        })
    },[])

    return data
}

export default useFetch