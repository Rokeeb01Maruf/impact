import { User, Heart, Send, MessageCircle } from "lucide-react"
export default function Post(){
    return(<>
        <div className="flex flex-col gap-y-3">
            <div className="bg-purple-50 rounded-sm w-full">
                <header className="p-2 flex justify-between items-center mb-2">
                    <div className="flex gap-x-5 items-center">
                        <User stroke="white" size={35} className="fill-purple-50 bg-gray-400 rounded-full p-0.5"/>
                        <button className="">
                            <h2 className="font-montserrat text-purple-950 font-bold text-sm">Maruf Rokeeb</h2>
                            <p className="text-sm text-gray-400 font-roboto font-light">@rokeeb01maruf</p>
                        </button>
                    </div>
                    <button className="text-purple-950 font-fira font-semibold text-sm">Follow</button>
                </header>
                <main className="w-full px-5 mb-2">
                    <div className="w-full bg-purple-100">
                        <img src="/images/post1.jpg" alt="profile" className="max-h-75 cursor-pointer mb-2 mx-auto"/>
                    </div>
                    <h3 className="text-[.9rem] font-roboto">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatem maiores, cumque iusto officia ducimus repudiandae labore facilis ipsum facere officiis eaque dolorum? Aperiam corrupti quaerat dolorem culpa autem exercitationem harum?</h3>
                </main>
                <footer className="w-full border-4 px-5 border-purple-100 rounded-sm">
                    <div className="flex justify-between">
                        <div className="flex flex-col items-center">
                            <p className="font-fira text-sm font-light">25K likes</p>
                            <button>
                                <Heart className="fill-transparent stroke-purple-950"/>
                            </button>
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="font-fira text-sm font-light">25K likes</p>
                            <button>
                                <MessageCircle className="fill-transparent stroke-purple-950"/>
                            </button>
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="font-fira text-sm font-light">25K shares</p>
                            <button>
                                <Send className="fill-transparent stroke-purple-950"/>
                            </button>
                        </div>
                    </div>
                    <div className="w-full flex gap-x-2 p-1 mb-2 rounded-sm items-center mt-3">
                        <textarea  name="" id="comment" className="w-full border border-purple-950 outline-0 p-2" placeholder="comment..."></textarea>
                        <button className="bg-purple-950 hover:bg-purple-300 cursor-pointer hover:text-purple-950 text-purple-100 font-fira text-sm py-1 px-2 rounded-sm">comment</button>
                    </div>
                </footer>
            </div>
            <div className="bg-purple-50 rounded-sm w-full">
                <header className="p-2 flex justify-between items-center mb-2">
                    <div className="flex gap-x-5 items-center">
                        <User stroke="white" size={35} className="fill-purple-50 bg-gray-400 rounded-full p-0.5"/>
                        <button className="">
                            <h2 className="font-montserrat text-purple-950 font-bold text-sm">Orumogege Alimi</h2>
                            <p className="text-sm text-gray-400 font-roboto font-light">@Orumogege1</p>
                        </button>
                    </div>
                    <button className="text-purple-950 font-fira font-semibold text-sm">Follow</button>
                </header>
                <main className="w-full px-5 mb-2">
                    <div className="w-full bg-purple-100">
                        <img src="/images/post2.jpg" alt="profile" className="max-h-75 cursor-pointer mb-2 mx-auto"/>
                    </div>
                    <h3 className="text-[.9rem] font-roboto">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatem maiores, cumque iusto officia ducimus repudiandae labore facilis ipsum facere officiis eaque dolorum? Aperiam corrupti quaerat dolorem culpa autem exercitationem harum?</h3>
                </main>
                <footer className="w-full border-4 px-5 border-purple-100 rounded-sm">
                    <div className="flex justify-between">
                        <div className="flex flex-col items-center">
                            <p className="font-fira text-sm font-light">2K likes</p>
                            <button>
                                <Heart className="fill-transparent stroke-purple-950"/>
                            </button>
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="font-fira text-sm font-light">1.5K likes</p>
                            <button>
                                <MessageCircle className="fill-transparent stroke-purple-950"/>
                            </button>
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="font-fira text-sm font-light">200 shares</p>
                            <button>
                                <Send className="fill-transparent stroke-purple-950"/>
                            </button>
                        </div>
                    </div>
                    <div className="w-full flex gap-x-2 p-1 mb-2 rounded-sm items-center mt-3">
                        <textarea  name="" id="comment" className="w-full border border-purple-950 outline-0 p-2" placeholder="comment..."></textarea>
                        <button className="bg-purple-950 hover:bg-purple-300 cursor-pointer hover:text-purple-950 text-purple-100 font-fira text-sm py-1 px-2 rounded-sm">comment</button>
                    </div>
                </footer>
            </div>
        </div>
    </>)
}