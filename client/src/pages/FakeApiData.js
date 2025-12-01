import React, { useEffect, useState } from 'react'

const FakeApiData = () => {


const [fakeDApiData, setFakeApiData] = useState([])


 const getFakeData = async ()=>{
     try {
         const response = await fetch(`https://jsonplaceholder.typicode.com/posts`)
         const resData = await response.json()
         setFakeApiData(resData)
     } catch (error) {
         console.error("Fetch Error :", error )
     }
 }

useEffect(()=>{
    getFakeData()
},[])

  return (
    <div className='container'>
      <h1>Single Page Crud Opreration</h1>
        <div className='row'>
           
             <div className='col' >
                <table>
                    <thead>
                        <tr>
                         <th>userId</th>
                         <th>id</th>
                         <th>title</th>
                         <th>body</th>
                         <th>Actions</th>
                     </tr>
                    </thead>
                    <tbody>
                        {fakeDApiData.map((data)=>(
                            <tr key={data.id}>
                                <td>{data.userId}</td>
                                <td>{data.id}</td>
                                <td>{data.title}</td>
                                <td>{data.body}</td>
                                <td><button className='btn btn-warning'>Update</button> <button className='btn btn-danger'>Delete</button></td>
                            </tr>
                        ))}
           
                    </tbody> 
                </table>
             </div>
        </div>
    </div>
  )
}

export default FakeApiData
