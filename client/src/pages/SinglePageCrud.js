import React, { useEffect, useState } from 'react'
import Styles from "./SinglePageCrud.css"

const SinglePageCrud = () => {
const [formData, setFormData] =useState([])
const [name, setName] =useState("")
const [email, setEmail] =useState("")
const [age, setAge] =useState("")
const [city, setCity] =useState("")

const [updateUser, setUpdateUser] = useState(false)
const [user, setUser] = useState(null)

const [formOpen, setFromOpen] = useState(false)


const fetchUserData = async () =>{
  try {
    const response = await fetch(`http://localhost:5000/users`)
    const data = await response.json();
    setFormData(data)
  } catch (error) {
    console.log("Fetch Error:", error)
  }
  }
useEffect(()=>{
    fetchUserData()
  },[])



const handleSubmit = async (e) =>{
  e.preventDefault()

  

  const form = {name, email,age, city}

  if(!name || !email || !age || !city){
    return window.alert("Please Enter Valid Input...!")
  }
  if(updateUser){
    try {
       const response = await fetch(`http://localhost:5000/update/${user._id}`,{
      method:"PATCH",
      headers:{
        "Content-type": "application/json"
      },
      body: JSON.stringify(form)
    })


   

    if(!response.ok){
     return alert("Update Failed")
    }else{

      fetchUserData()
      alert("Update Success")
      setFromOpen(false)
      setUpdateUser(false)
      setName("")
      setEmail("")
      setAge("")
      setCity("")

   
    }
    } catch (error) {
      console.log("Update Failed")
    }
   

  }else{
  try {
    const response = await fetch(`http://localhost:5000/upload`,{
      method:"POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify(form)
    })

  

    if(!response.ok){
      alert("Upload Failed")
    }else{
    alert("Upload Success")
    fetchUserData()
    setFromOpen(false)
    setName("")
    setEmail("")
    setAge("")
    setCity("")

    }
   
  } catch (error) {
    console.log("Upload Error:", error)
  }
  }
 
  }

const addUser = ()=>{
  
  if(!formOpen){
    setName("")
    setEmail("")
    setAge("")
    setCity("")
    setFromOpen(true)
    setUpdateUser(false)
  }
}

const handleDelete = async (id)=>{

  const confrimDelete = window.confirm("Are you sure delete this user..!")

  if(confrimDelete){

try {
   const response =  await fetch(`http://localhost:5000/delete/${id}`,{
    method:"DELETE"
  })
    const updatedUser = formData.filter((user)=>(user._id !== id))
  setFormData(updatedUser)
} catch (error) {
  
  }
  }
}
const handleUpdate =(user)=>{

     setFromOpen(true)
    if(user._id){ 
      setName(user.name)
      setEmail(user.email)
      setAge(user.age)
      setCity(user.city)
      setUser(user)
      setUpdateUser(true)
    }
   }




  return (
    <div >
      <div className='main-form'>
        <div className='d-flex justify-content-evenly'> 
           <h1>Single Page Crud System</h1>  
           <button className='btn btn-primary me-5' onClick={addUser}>Add User</button>
        </div>
        <div className=''>
            <div className='' >
             
              {formOpen ? ( 
                <div className='formVisible'>
                       <form onSubmit={handleSubmit} >
                        <div className='formdata'>
                          <span className='form-close' onClick={()=>{setFromOpen(false)}} >Close</span>
                        <h2 className={updateUser ? 'm-3 text-secondary' : 'm-3 text-primary'}>{updateUser ? <span>Update User</span> : <span>Add User</span>}</h2>
                        <div className='form-field'>
                            <label className=''> Name: </ label>
                             <input type='text' className='' placeholder='Enter Name' name="name" value={name}  onChange={(e)=> setName(e.target.value)}/>
                        </div>
                        <div className='form-field'>
                             <label className=''> Email: </ label>
                             <input type='passwrod' className='' placeholder='Enter Email' name="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                         </div>
                        <div className='form-field'>
                            <label className=''> Age: </ label>
                             <input type='text' className='' placeholder='Enter Age' name="age" value={age}  onChange={(e)=> setAge(e.target.value)}/>
                        </div>
                        <div className='form-field'>
                             <label className=''> City: </ label>
                             <input type='text' className='' placeholder='Enter City' name="city" value={city} onChange={(e)=>setCity(e.target.value)}/>
                          </div>
                          <div className='form-field'>
                            
                              <button className={updateUser ? 'btn btn-warning mt-2 px-5' : 'btn btn-primary mt-2 px-5'}>{updateUser ? <span>Update</span> : <span>Submit</span>}</button>
                          </div>
                          </div>
                        </form>  
                    </div>):("")}
                
            </div>
                 </div>
            </div>
            <table className='user-table'>
                <thead>
                    <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Age</th>
                    <th>City</th>
                    <th>Actions</th>
                    </tr>
                </thead>
            <tbody>
              {formData.map((user, index)=>(
                <tr key={user._id}>
                    <td>{index +1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.age}</td>
                    <td>{user.city}</td>
                    <td>
                      <button className='btn btn-warning' onClick={()=> (handleUpdate(user))}>Update</button> 
                      <button className='btn btn-danger ms-1' onClick={()=>{handleDelete(user._id)}}>Delete</button>
                    </td>
               </tr>
              ))}
            </tbody>
          </table>
   
    </div>
  )
}

export default SinglePageCrud
