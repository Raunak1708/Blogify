// import { useState } from "react"
import React ,{useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {Login as authLogin} from '../store/authSlice'
import {Button,Input,Logo} from './index'
import {useDispatch} from "react-redux"
import authService from "../appwrite/auth"
import {useForm} from "react-hook-form"


function Login(){
    const navigate =useNavigate()
    const dispatch =useDispatch()
    const {register,handleSubmit}=useForm()
    const [error ,seterror]=useState("")
    const login=async(data)=>{
        seterror("")
        try {
            const session=await authService.login(data)
            if(session){
                const userData=await authService.getcurrentuser()
                if(userData){
                    dispatch(authLogin(userData))
                }
                navigate("/")
            }
        } catch (error) {
            seterror(error.message)
        }
    }
    return()
}
export default Login