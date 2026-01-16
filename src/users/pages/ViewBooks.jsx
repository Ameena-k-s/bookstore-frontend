import React from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button } from 'flowbite-react'
import { useState } from 'react'
import {  getViewBooksAPI, paymentAPI } from '../../services/allAPIs'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import {loadStripe} from '@stripe/stripe-js';


function ViewBooks() {
const params= useParams()
   const { id } =params
   console.log(id);
   console.log(params);
   

  const makePayment=async()=>{
        alert("Payment")
        console.log(viewBooks);
        const stripe = await loadStripe('pk_test_51SplvDQjIVMrIJmizrcwT8locXQyEPlRUgZ7yiiiPSuXXaugPDJdaePA9C2P3KMFiePpc2WhM99xvPu3AKTVkjfw00NhCu7hLy');
        console.log(stripe);
        const reqHeader = {
          Authorization:`Bearer ${token}`
        }
        const reqBody={
          bookDetails:viewBooks
        }
        try{
          const response = await paymentAPI(reqBody,reqHeader)
          console.log(response);
          // const sessionID = response.data.sessionID
          const checkoutUrl = response.data.session.url;

          window.location.href = checkoutUrl; //redirect directly
          // console.log(response.data);
          

          const sessionID = response.data.sessionID;  //make sure backend 
          stripe.initCheckout({
            sessionID:sessionID
          });
         }
        catch(err){
          console.log(err);
          
        }
      }

  const[viewBooks,setViewBooks]=useState({})

  const[token,setToken]=useState("")
  console.log(token);
  
  useEffect(()=>{
    setToken(sessionStorage.getItem("token"))

  })

  const getViewBook = async () => {
    try {
       const reqHeader = {
      Authorization:`Bearer ${token}`
    }
          const result=await  getViewBooksAPI(id,reqHeader)
          console.log(result);
          if(result.status==200){
            setViewBooks(result.data)
          }
        } catch (error) {
          console.log("error"+error);
          
        }
       }
console.log(viewBooks);

       
          useEffect(()=>{
        getViewBook()
       },[token])

  
  

  
  return (
    <div>
        <Header/>
          <div className="flex justify-evenly flex-wrap p-20">
  <div className="w-1/3  ...">
    <img src={viewBooks.imageUrl}  alt="" className='h-50 w-50'/>
  </div>
  <div className="w-2/3 flex flex-wrap flex-col gap-4...">
  <h1>{viewBooks.title}</h1>
      <h3>{viewBooks.author}</h3>
    <h4>  {viewBooks.price} </h4>
      <p>  {viewBooks.abstract}</p>
     
        <div className='flex'>
          <Button>back</Button>
          <Button onClick={makePayment}>Buy</Button>
        </div>
  </div>
  
</div>
        <BookStoreFooter/>
    </div>
  )
}

export default ViewBooks