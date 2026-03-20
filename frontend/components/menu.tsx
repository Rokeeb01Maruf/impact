"use client"
import { UserCircle, Plus, Users2, User, MessageCircleMore, HomeIcon } from "lucide-react"
import { useRouter } from "next/navigation"
export default function Menu(){
   const router = useRouter()
    return(
        <div className="flex-1/4 bg-purple-100 px-5 shadow-lg static rounded-xl backdrop-blur-lg">
            <header className="mt-2 mb-4">
                <h2 className="font-montserrat text-lg font-bold">Menu</h2>
            </header>
            <main className="flex flex-col gap-y-6">     
                <button className="flex cursor-pointer items-center gap-x-2">
                   <Plus size={30} strokeWidth={3} className="stroke-blue-800 p-1"/>
                   <p className="font-roboto font-bold text-gray-800">Create Post</p>
                </button>
                <button onClick={()=>router.push("/home")} className="flex cursor-pointer items-center gap-x-2">
                   <HomeIcon size={30} strokeWidth={2} className="fill-purple-800 stroke-gray-500"/>
                   <p className="font-roboto font-bold text-gray-800">Home</p>
                </button>
                <button className="flex cursor-pointer items-center gap-x-2">
                   <Users2 strokeWidth={0} size={30} className="fill-green-800"/>
                   <p className="font-roboto font-bold text-gray-800">Followers</p>
                </button>
                <button className="flex cursor-pointer items-center gap-x-2">
                   <User strokeWidth={0} size={30} className="fill-red-800"/>
                   <p className="font-roboto font-bold text-gray-800">Following</p>
                </button>
                <button className="flex cursor-pointer items-center gap-x-2">
                   <MessageCircleMore stroke="darkblue"  size={30} className="fill-white backdrop-blur-sm"/>
                   <p className="font-roboto font-bold text-gray-800">Messages</p>
                </button>
                <button className="flex cursor-pointer items-center gap-x-2">
                   <UserCircle size={30} className="fill-blue-100 stroke-gray-400"/>
                   <p className="font-roboto font-bold text-gray-800">Profile</p>
                </button>
            </main>
        </div>
    )
}