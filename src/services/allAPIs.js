import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// Function to call API endpoints
//1 Register User 
export const registerUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}
//2 Login 
export const loginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}

//2  Google Login 
export const googleloginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}

// ADD book API
export const AddBookAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addbook`,reqBody,reqHeader)
}

// GET Allbook API
export const getAllBooksAPI = async(searchKey,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getBooks?search=${searchKey}`,{},reqHeader)
}

// GET Home book API
export const getHomeBooksAPI = async()=>{
    return await commonAPI('GET',`${serverURL}/api/getHomeBooks`,{},{})
}

// GET View book API
export const getViewBooksAPI = async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewBook/${id}`,{},reqHeader)
}

//ADMIN _get users
export const getUserAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getUser`,{},reqHeader)
}

//ADMIN _udate user
export const updateAdminAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/update-admin`,reqBody,reqHeader)
}

//GET Admin
export const getAdminAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getAdmin`,{},reqHeader)
}

//Payment Api
export const paymentAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/makePayment`,reqBody,reqHeader)
}