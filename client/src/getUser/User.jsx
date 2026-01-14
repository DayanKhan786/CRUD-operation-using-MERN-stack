import React, { useEffect, useState } from 'react'
import "./User.css";
import axios from "axios";
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const User = () => {

    const[Users, setUsers]=useState([])
    useEffect(()=>{
        const fetchData = async()=>{
            try {
                
               const response = await axios.get("http://localhost:8000/api/users")
              setUsers(Array.isArray(response.data) ? response.data : response.data.data || []);


            } catch (error) {
               console.log("Error while fetching data", error) 
            }
        };
        fetchData()
    },[]);

    const deleteUser = async (userId)=>{
        await axios.delete(`http://localhost:8000/api/users/${userId}`)
        .then((response)=>{
            setUsers((prevuser)=>prevuser.filter((user)=>user._id !==userId))
                    toast.success(response.data.message,{position:"top-right"});
        })
        .catch((error)=>{
            console.log(error);
        });
    };
  return (
    <div className="UserTable">
        <Link to="/add" type="button" className="btn btn-primary">
            Add user
             <i className="fa-solid fa-user-plus"></i></Link>

        {Users.length=== 0?(
            <div className='noData'>
                <h1>No Data to Display</h1>
                <p>Please add the new User</p>
                </div>
        ):(
             <table className="table table-borderd">
            <thead>
                <tr>
                    <th scope="col">Serial.No </th>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Address</th>
                    <th scope="col">Action</th>
                </tr>
            </thead>
            <tbody>
                {Users.map((User,index)=>{
                    console.log(User)
                    console.log(User.address)
                    return(
                         <tr key={User._id}>
                    <td>{index+1}</td>
                    <td>{User.name}</td>
                    <td>{User.email}</td>
                    <td>{User.address}</td>
                    <td className='actionButtons'>
                        <Link to={`/update/${User._id}`} type="button" class="btn btn-info">
                            <i className="fa-solid fa-pen-to-square"></i>
                        </Link>
                         
                        <button 
                            onClick={()=>deleteUser(User._id)}
                        
                        type="button" class="btn btn-danger">
                             <i className="fa-solid fa-trash"></i>
                             </button>
                        </td>
                </tr>
                    );
                })}
               
            </tbody>
        </table>
        )}

       
    </div>
)
}

export default User