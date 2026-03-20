import { Plus, Search } from "lucide-react"
export default function Header(){
    return(
        <div className="w-full border-b bg-purple-50 flex justify-between px-12.5 items-center border-gray-100 h-15">
            <h2 className="font-montserrat select-none text-2xl font-bold text-purple-950 cursor-pointer">impact</h2>
            <div className="flex gap-x-2">
                <button className="font-fira gap-x-1 px-2 hover:bg-purple-200 duration-300 hover:text-purple-950 text-gray-800 cursor-pointer text-sm flex items-center shadow-purple-200 rounded-full shadow-sm p-1">
                    <Plus size={18}/>
                    <p>Create Post</p>
                </button>
                <button className="font-fira gap-x-1 px-2 hover:bg-purple-200 duration-300 hover:text-purple-950 text-gray-800 cursor-pointer text-sm flex items-center shadow-purple-200 rounded-full shadow-sm p-1">
                    <Search size={15}/>
                    <p>Search</p>
                </button>
            </div>
        </div>
    )
}