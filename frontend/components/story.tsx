import { User, PlusCircle } from "lucide-react"
export default function Story(){
    return(
        <div className="">
            <div className="flex gap-x-1 w-full h-20 bg-purple-50 p-0.5 rounded-sm border-purple-200 border">
                <div className="h-full flex items-start relative rounded-lg border justify-center border-purple-300 w-17">
                    <User fill="grey" strokeWidth={0} size={60}/>
                    <PlusCircle fill="purple" stroke="white" size={40} className="absolute left-3.5 bottom-1"/>
                </div>
                <div className="h-full border-2 relative border-green-400 rounded-lg p-0.2">
                    <User fill="grey" strokeWidth={0} className="absolute top-1 left-1 size-4 rounded-full bg-purple-50 p-0.5"/>
                    <img src="./images/story1.jpg" alt="" className="max-w-18 max-h-full rounded-lg"/>
                </div>
                <div className="h-full border-2 relative border-green-400 rounded-lg p-0.2">
                    <User fill="grey" strokeWidth={0} className="absolute top-1 left-1 size-4 rounded-full bg-purple-50 p-0.5"/>
                    <img src="./images/post2.jpg" alt="" className="max-w-18 max-h-full rounded-lg"/>
                </div>
                <div className="h-full border-2 relative border-green-400 rounded-lg p-0.2">
                    <User fill="grey" strokeWidth={0} className="absolute top-1 left-1 size-4 rounded-full bg-purple-50 p-0.5"/>
                    <img src="./images/post1.jpg" alt="" className="max-w-18 max-h-full rounded-lg"/>
                </div>
                <div className="h-full border-2 relative border-green-400 rounded-lg p-0.2">
                    <User fill="grey" strokeWidth={0} className="absolute top-1 left-1 size-4 rounded-full bg-purple-50 p-0.5"/>
                    <img src="./images/post3.jpg" alt="" className="max-w-18 max-h-full rounded-lg"/>
                </div>
                <div className="h-full border-2 relative border-green-400 rounded-lg p-0.2">
                    <User fill="grey" strokeWidth={0} className="absolute top-1 left-1 size-4 rounded-full bg-purple-50 p-0.5"/>
                    <img src="./images/post4.jpg" alt="" className="max-w-18 max-h-full rounded-lg"/>
                </div>
                <div className="h-full border-2 relative border-green-400 rounded-lg p-0.2">
                    <User fill="grey" strokeWidth={0} className="absolute top-1 left-1 size-4 rounded-full bg-purple-50 p-0.5"/>
                    <img src="./images/post5.jpeg" alt="" className="max-w-18 bg-gray-200 max-h-full rounded-lg"/>
                </div>
                <div className="h-full border-2 relative border-green-400 rounded-lg p-0.2">
                    <User fill="grey" strokeWidth={0} className="absolute top-1 left-1 size-4 rounded-full bg-purple-50 p-0.5"/>
                    <img src="./images/post3.jpg" alt="" className="max-w-18 bg-gray-200 max-h-full rounded-lg"/>
                </div>
                <div className="h-full border-2 relative border-green-400 rounded-lg p-0.2">
                    <User fill="grey" strokeWidth={0} className="absolute top-1 left-1 size-4 rounded-full bg-purple-50 p-0.5"/>
                    <img src="./images/post4.jpg" alt="" className="max-w-18 bg-gray-200 max-h-full rounded-lg"/>
                </div>
            </div>
        </div>
    )
}