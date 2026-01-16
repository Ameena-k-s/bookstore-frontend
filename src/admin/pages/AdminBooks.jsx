import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import { Button, Card } from "flowbite-react";
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { getAllBooksAPI, getUserAPI } from '../../services/allAPIs';


function AdminBooks() {
 // to get token
  const [token,setToken]=useState('')
useEffect(()=>{
  
  setToken(sessionStorage.getItem("token"))
},[])
 const[userData,setUserData]=useState([])
  const getUsers=async()=>{
    const reqHeader={
      Authorization:`Bearer ${token}`
    }
    try {
      const response= await getUserAPI(reqHeader)
      console.log(response);
      setUserData(response.data)
      
    } catch (error) {
      console.log("User error"+error);
      
      
    }
  }
  console.log(userData);

   const[bookDetails,setBookDetails]=useState([])
  const getBooks=async()=>{
    const reqHeader={
      Authorization:`Bearer ${token}`
    }
    try {
      const response= await getAllBooksAPI(reqHeader)
      console.log(response);
      setBookDetails(response.data)
      
    } catch (error) {
      console.log("User error"+error);
      
      
    }
  }
  console.log(bookDetails);


   // 2 to excute api function we need useEffect
        useEffect(()=>{
          if(token){
            getUsers()
          }
     },[token])
      // 2 to excute api function we need useEffect
        useEffect(()=>{
          if(token){
            getBooks()
          }
     },[token])
  return (
    <div>
      <div>
        <AdminHeader />
        <section>
          <div class="flex  ...">
            <div class="w-64  ...">
              <AdminSideBar />
            </div>
            <div class="w-2/3 ...">
              <div>
                <h1 className='text-center text-2xl my-5'> All books</h1>
                <div className="ps-10">
                  <Tabs aria-label="Full width tabs" variant="fullWidth">
                    <TabItem active title="BookList" icon={HiUserCircle}>

                      <div class="flex flex-wrap ">
                        
                          {
                          bookDetails? bookDetails.map(item=>
                          <div class="basis-2xs">
                          <Card
                            className="w-50 m-5 !bg-amber-50"     >
                            <img src={item.imageUrl} width={'150px'} alt="" />
                            <h5 className=" font-bold tracking-tight text-gray-900">
                             {item.title}
                             {item.author}
                             {item.dprice}
                             {item.price}
                            </h5>

                          </Card>
                          </div>
                          ):"Error"
                         
                         }
                        
                       
                      </div>

                    </TabItem>
                    <TabItem title="Users" icon={MdDashboard}>
                      <div class="flex flex-wrap ">
                        
                          {userData? userData.map(item=>
                          <div class="basis-2xs">
                          <Card
                            className="flex justify-evenly w-50 m-5 !bg-amber-50"     >
                            <div className='basis-4xs'>
                              <p>{item._id}</p>
                              <img src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/8801697a.webp" className='rounded-full' width={'50px'} alt="" />

                            </div>
                            <div className='basis-4xs'>
                              <h5 className=" font-bold tracking-tight text-gray-900">
                                {item.username}
                              </h5>
                              <h6>{item.email}</h6>
                            </div>

                          </Card>
                          </div>
                          ):"error"}

                        
                   
                      </div>
                    </TabItem>
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AdminBooks
