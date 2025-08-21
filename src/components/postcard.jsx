import React from "react"
import appwriteService from "../appwrite/config2"
import {Link} from "react-router-dom"
function PostCard({$id,title,feacturedImage}){
    return (
        <link to={`/post/${$id}`} >
            <div className="w-full bg-gray-100 rounded-xl px-4 ">
                <div className="w-full justify-center mb-4">
                    <img src={appwriteService.getFilePreview(feacturedImage)} alt={title}
                    className="rounded-xl" />
                </div>
                <h2 className="text-xl font-bold">{title}</h2>
            </div>
            </link>
    )
}

export default PostCard