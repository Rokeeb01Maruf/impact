import Post from "@/components/post"
import Story from "@/components/story"
export default function Page(){
    return(
        <div className="flex-2/4 shadow-lg overflow-y-scroll backdrop-blur-sm rounded-lg p-2">
            <header>
                <Story />
            </header>
            <main className="mt-2">
                <Post/>
            </main>
        </div>
    )
}