import React, { useEffect, useState } from 'react'
//fetch is inbuilt and we need seperate method to acess but no need of method in 
// axios and axios is 3 party so that we need to import it
export default function Demo3() {
    const [data,setData]=useState([])
    const [error,setError]=useState("")
    const fetchdata=async()=>{
        try{
           const response=await fetch("https://fakestoreapi.com/products")
           const result=await response.json()
           setData(result)
        }
        catch(err){
           setError(err.message) 
        }
    }
    useEffect(()=>{
    fetchdata()
    },[]);//empty dependency
  return (
    <div>
        <h3><u>Fetch API Demo using then catch</u></h3>
        {
         error ? <p style={{color:"red"}}>{error}</p>:
         data.length==0? <p style={{color:"green"}}>No data found</p>:
         <table border={1}>
            <thead>
                <tr>
                <th>ID</th>
                <th>TITLE</th>
                <th>PRICE</th>
                <th>IMAGE</th>
                <th>Count</th>
                </tr>
            </thead>
            <tbody>
                {
                    data.map((product,index)=>(
                      <tr key={index}>
                        <td>{product.id}</td>
                        <td>{product.title}</td>
                        <td>{product.price}</td>
                        <td><img src={product.image} alt={product.title} width="25%" height="25%" /></td>
                        <td>{product.rating.count}</td>

                      </tr>
                    ))
                }
            </tbody>
         </table>

        }
        <hr color="black"></hr>
    </div>
  )
}