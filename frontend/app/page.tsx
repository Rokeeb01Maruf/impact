"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, UserCircle, ImageUp, Mail, LockKeyhole, ReplaceAll } from "lucide-react"
type signUp = {fullname: string, email: string, username: string, profile: undefined | Blob, dob: string, password: string}
export default function Page(){
    const [eye, setEye] = useState([false, false])
    const [prevent, setPrevent] = useState([false, 1])
    const [password, setPassword] = useState([false, false])
    const [signData, setSignData] = useState({mail: "", password: ""})
    const [imageUrl, setImageURl] = useState<undefined | string>(undefined)
    const [step, setStep] = useState(0)
    const [isChecked, setIsChecked] = useState(false)
    const [valid, setValid] = useState([false, false])
    const [cfr, setCFR] = useState("")
    const [sign, setSign] = useState("in")
    const [first, setFirst] = useState([true, true, true])
    const [error, setError] = useState([false, 1])
    const [data, setData] = useState<signUp>({fullname: "", email: "", username: "", profile: undefined, dob: "", password: ""})

    useEffect(()=>{
        if(data.profile != undefined){
            const url = URL.createObjectURL(data.profile)
            setImageURl(url)
        }
    }, [data.profile])
    const validateFirst = () =>{
        if(data.fullname == ""){
            const value = [...first]
            value[0] = false
            setFirst(value)
            return
        }else if(data.username == ""){
            const value = [...first]
            value[1] = false
            setFirst(value)
            return
        }else if(!data.email.includes("@") || !data.email.includes(".com")){
            const value = [...first]
            value[2] = false
            setFirst(value)
        }else{
            setFirst([true, true, true])
            const validi = [...valid]
            validi[0] = true
            setValid(validi)
            setStep(2)
        }
    }

    const validateSecond = () => {
        if( data.profile == undefined){
            setError([true, 1])
            setTimeout(()=>{
                setError([false, 1])
            }, 1000)
            return
        }else if(data.dob == ""){
            setError([true, 2])
            setTimeout(()=>{
                setError([false, 1])
            }, 1000)
            return
        }else{
            const validi = [...valid]
            validi[1] = true
            setValid(validi)
            setError([false, 1])
            setStep(1)
        }
    }

    const handleLogin = async() => {
        const file = {password_hash: signData.password, email: signData.mail}
        await fetch("http://localhost:8000/signin",{
            method: "POST",
            headers: {
                "content-Type" : "application/json"
            },
            body: JSON.stringify(file)
        })
        .then(res=>res.json())
        .then(data=> {
            console.log(data)
        })
    }
    const handleSignUp = async() => {
        const file = {name: "Neon", password_hash: "Real-man", email: "dayorokeeb234@gmail.com"}
        await fetch("http://localhost:8000/signup",{
            method: "POST",
            headers: {
                "content-Type" : "application/json"
            },
            body: JSON.stringify(file)
        })
        .then(res=>res.json())
        .then(data=> {
            console.log(data)
        })
    }
    const handleSubmit = async() =>{
        if(data.password.length < 11){
            const value = [...password]
            value[0] = true
            setPassword(value)
            return
        }else if(data.password !== cfr){
            const value = [...password]
            value[1] = true
            setPassword(value)
            return
        }else if(isChecked === false){
            setPrevent([true, 1])
            setTimeout(()=>{
                setPrevent([false, 1])
            }, 2000)
            return
        }else if(data.fullname == ""){
             setPrevent([true, 2])
            setTimeout(()=>{
                setPrevent([false, 1])
            }, 2000)
            return
        }else if(data.username == ""){
            setPrevent([true, 2])
            setTimeout(()=>{
                setPrevent([false, 1])
            }, 2000)
            return
        }else if(!data.email.includes("@") || !data.email.includes(".com")){
            setPrevent([true, 2])
            setTimeout(()=>{
                setPrevent([false, 1])
            }, 2000)
            return
        }else if( data.profile == undefined){
            setPrevent([true, 2])
            setTimeout(()=>{
                setPrevent([false, 1])
            }, 2000)
            return
        }else if(data.dob == ""){
            setPrevent([true, 2])
            setTimeout(()=>{
                setPrevent([false, 1])
            }, 2000)
            return
        }else{
            const formdata = new FormData()
            formdata.append("fullname", data.fullname)
            formdata.append("username", data.username)
            formdata.append("email", data.email)
            formdata.append("profile", data.profile)
            formdata.append("password", data.password)
            formdata.append("dob", data.dob)

            const res = await fetch("http://localhost:8000/signup",{
                method: "POST",
                headers: {
                    "content-Type" : "application/json"
                },
                body: formdata
            })
            if(!res.ok){
                console.log({error: "server error"})
            }
            const result = await res.json()
            console.log(result)
        }
    }
    return(
        <div className="w-full h-screen flex">
            { sign === "up" ? (
                <div className="w-200 flex h-115 mx-auto my-auto bg-purple-50 shadow-sm backdrop-blur-md shadow-gray-400">
                    <div className="pt-12.5 flex flex-col justify-between px-8 flex-1/3 rounded-tl-sm rounded-bl-sm bg-purple-950 h-full">
                        <h2 className="text-xl mb-2 w-full text-left font-montserrat font-bold text-white">
                            impact
                        </h2>
                        <div className="h-full font-roboto pb-10 flex flex-col justify-between text-gray-200">
                            <div className="">
                                <button onClick={()=>setStep(0)} className="cursor-pointer flex pt-5 gap-x-2 items-center justify-left">
                                    <p className={`px-2 py-0.8 rounded-full border border-white ${step == 0 ? "text-purple-950 bg-white" : "text-white bg-purple-950"} `}>1</p>
                                    <p className="font-roboto">Personal info </p>
                                </button>
                                <button onClick={()=>setStep(2)} className="flex pt-5 cursor-pointer gap-x-2 items-center justify-left">
                                    <p className={`px-2 py-0.8 rounded-full border border-white ${step == 2 ? "text-purple-950 bg-white" : "text-white bg-purple-950"} `}>2</p>
                                    <p className="font-roboto">Profile setup</p>
                                </button>
                                <button onClick={()=>setStep(1)} className="flex pt-5 cursor-pointer gap-x-2 items-center justify-left">
                                    <p className={`px-2 py-0.8 rounded-full border border-white ${step == 1 ? "text-purple-950 bg-white" : "text-white bg-purple-950"} `}>3</p>
                                    <p className="font-roboto">Password & Consent</p>
                                </button>
                            </div>
                            <div className="">
                                <p className="text-sm">Already have an account? <button onClick={()=>setSign("in")} className="text-blue-500 cursor-pointer font-fira">Sign in</button></p>
                            </div>
                        </div>
                    </div>
                    <div className="flex-2/3 h-full px-8 pt-12.5">
                        <div className={`${step != 0 ? "hidden" : "flex"} flex-col h-full`}>
                            <h2 className="mx-auto font-montserrat font-bold text-purple-900 text-xl">Personal info</h2>
                            <div className="flex flex-col justify-between h-full mb-15">
                                <div className="mt-5">
                                    <label htmlFor="fullname">
                                        <p className="font-fira mb-1">Full name</p>
                                        <input onInput={(e: React.ChangeEvent<HTMLInputElement>)=>{
                                            const val = e.target.value
                                            const value = [...first]
                                            value[0] = true
                                            setFirst(value)
                                            const newData = {...data}
                                            newData.fullname = val
                                            setData(newData)
                                        }}  type="text" id="fullname" className={`border ${first[0] ? "border-black" : "border-red-500"} outline-0 px-1 w-full mb-2 h-9 rounded-sm`}/>
                                    </label>
                                    <label htmlFor="username" className="">
                                        <p className="font-fira mb-1">Username</p>
                                        <input onInput={(e: React.ChangeEvent<HTMLInputElement>)=>{
                                            const val = e.target.value
                                            const value = [...first]
                                            value[1] = true
                                            setFirst(value)
                                            const newData = {...data}
                                            if(val != ""){
                                                newData.username = `@${val.toLocaleLowerCase().split(" ").join("")}`
                                            }else{
                                                newData.username = ""
                                            }
                                            setData(newData)
                                        }} type="text" id="username" className={`border px-1 ${first[1] ? "border-black" : "border-red-500"} outline-0 w-full h-9 rounded-sm mb-2`}/>
                                        <p className="font-fira text-[.7rem] mb-1 text-green-500">{data.username}</p>
                                    </label>
                                    <label htmlFor="email" className="">
                                        <p className="font-fira mb-1">Email</p>
                                        <input onInput={(e: React.ChangeEvent<HTMLInputElement>)=>{
                                            const val = e.target.value
                                            const value = [...first]
                                            value[2] = true
                                            setFirst(value)
                                            const newData = {...data}
                                            newData.email = val
                                            setData(newData)
                                        }} type="email" id="email" className={`border ${first[2] ? "border-black" : "border-red-500"} px-1 outline-0 w-full h-9 rounded-sm mb-2`}/>
                                    </label>
                                    <fieldset className="border-t">
                                        <legend className="text-center font-montserrat">or sign up with</legend>
                                        <div className="flex gap-x-2 justify-center mt-2">
                                            <button className="cursor-pointer">
                                                <img src="/images/google.png" alt="google logo" className="w-8 bg-gray-300 rounded-sm" />
                                            </button>
                                            <button className="cursor-pointer">
                                                <img src="/images/github.png" alt="github logo" className="w-8 bg-gray-300 rounded-sm"/>
                                            </button>
                                            <button className="cursor-pointer">
                                                <img src="/images/x.png" alt="" className="w-8 bg-gray-300 p-1 rounded-sm"/>
                                            </button>
                                        </div>
                                    </fieldset>
                                </div>
                                <div className="flex justify-end">
                                    <button onClick={validateFirst} className="cursor-pointer hover:bg-purple-500 hover:text-purple-900 duration-300 bg-purple-900 text-white font-fira px-3 py-1 rounded-sm">Next</button>
                                </div>
                            </div>
                        </div>
                        <div className={`${step == 2 ? "flex" : "hidden"} flex-col h-full`}>
                            <h2 className="mx-auto font-montserrat font-bold text-purple-900 text-xl">Profile setup</h2> 
                                    {
                                        error[0] ? (
                                            <div className="absolute z-50 font-bold p-2 font-mono duration-300 transition-all text-white text-sm top-5 right-5 bg-red-500 w-fit">
                                                {
                                                    error[1] === 1 ? 
                                                    (<p>Please upload a profile</p>)
                                                    :(<p>
                                                        Please input your date of birth
                                                    </p>)
                                                }
                                            </div>
                                        ):null
                                    }
                            <div className="flex flex-col justify-between h-full mb-15">
                                <div className="mt-15 flex  flex-col justify-center items-center">
                                    <div className="flex flex-col justify-center items-center">
                                        {
                                            imageUrl === undefined ? (<UserCircle width={72} height={72}/>) : (
                                                <img src={imageUrl} className="rounded-full size-24" alt="profile pics"/>
                                            )
                                        }
                                        
                                        <label htmlFor="profile" className="flex text-gray-600 gap-x-2 mt-5 cursor-pointer">
                                            <p className="font-roboto text-lg hover:text-black">{data.profile ? "Change" : "Click to upload "}</p>
                                            {
                                                data.profile ? null : (<ImageUp />)
                                            }                                            
                                            <input onInput={(e: React.ChangeEvent<HTMLInputElement>)=>{
                                            const val :any= e.target.files?.[0]
                                            const newData = {...data}
                                            newData.profile = val
                                            setData(newData)
                                        }} type="file" accept="image/*" className="hidden" id="profile" />
                                        </label>
                                    </div>
                                    <div className="w-full mt-2">
                                        <label htmlFor="birth" className="flex justify-between px-5">
                                            <p className="font-fira">Date of birth</p>
                                            <input onInput={(e: React.ChangeEvent<HTMLInputElement>)=>{
                                            const val = e.target.value
                                            const newData = {...data}
                                            newData.dob = val
                                            setData(newData)
                                        }} type="date"/>
                                        </label>
                                    </div>
                                </div>
                                <div className="flex justify-between">
                                    <button onClick={()=>setStep(0)} className="cursor-pointer hover:bg-purple-500 hover:text-purple-900 duration-300 bg-purple-900 text-white font-fira px-3 py-1 rounded-sm">Back</button>
                                    <button onClick={validateSecond} className="cursor-pointer hover:bg-purple-500 hover:text-purple-900 duration-300 bg-purple-900 text-white font-fira px-3 py-1 rounded-sm">Next</button>
                                </div>
                            </div>
                        </div>
                        <div className={`${step == 1 ? "flex" : "hidden"} flex-col h-full`}>
                            <h2 className="mx-auto font-montserrat font-bold text-purple-900 text-xl">Password and Consent</h2>
                            {
                                        prevent[0] ? (
                                            <div className="absolute z-50 font-bold p-2 font-mono duration-300 transition-all text-white text-sm top-5 right-5 bg-red-500 w-fit">
                                                {
                                                    prevent[1] === 1 ? 
                                                    (<p>Please read and accept our terms</p>)
                                                    :(<p>
                                                        Please fill out the form first
                                                    </p>)
                                                }
                                            </div>
                                        ):null
                                    }
                            <div className="flex flex-col justify-between h-full mb-15">
                                <div className="mt-5">
                                    <label htmlFor="password" className="">
                                        <p className="font-fira mb-1">Password</p>
                                        <div className="relative">
                                            <div className="absolute top-1.5 right-3">
                                                {
                                                    !eye[0] ? (
                                                        <Eye onClick={()=>{
                                                            const newEye = [...eye]
                                                            newEye[0] = true
                                                            setEye(newEye)}} className="w-4 cursor-pointer"/>
                                                    ) : (
                                                        <EyeOff onClick={()=>{
                                                            const newEye = [...eye]
                                                            newEye[0] = false
                                                            setEye(newEye)}} className="cursor-pointer w-4"/>
                                                    )
                                                }
                                            </div>
                                            <input onChange={(e: React.ChangeEvent<HTMLInputElement>)=>{
                                                const val = e.target.value
                                                setPassword([false, false])
                                                const newData = {...data}
                                                newData.password = val
                                                setData(newData)
                                        }} type={`${eye[0] ? "text" : "password"}`} id="password" className={`px-1 outline-0 ${password[0] ? "border-red-500" : "border-black"} border w-full h-9 rounded-sm mb-1`}/>
                                        <p className="font-roboto mb-3 text-gray-400 text-[.7rem]">Your password should at least be 11 character long</p>
                                        </div>
                                    </label>
                                    <label htmlFor="password1" className="">
                                        <p className="font-fira mb-1">Confirm Password</p>
                                        <div className="relative">
                                            <div className="absolute top-1.5 right-3">
                                                {
                                                    !eye[1] ? (
                                                        <Eye onClick={()=>{
                                                            const newEye = [...eye]
                                                            newEye[1] = true
                                                            setEye(newEye)}} className="w-4 cursor-pointer"/>
                                                    ) : (
                                                        <EyeOff onClick={()=>{
                                                            const newEye = [...eye]
                                                            newEye[1] = false
                                                            setEye(newEye)}} className="cursor-pointer w-4"/>
                                                    )
                                                }
                                            </div>
                                            <input onChange={(e: React.ChangeEvent<HTMLInputElement>)=>{
                                                setPassword([false, false])
                                                const val = e.target.value
                                                setCFR(val)
                                                if(val !== data.password){
                                                    const value = [...password]
                                                    value[1] = false
                                                    setPassword(value)
                                                }
                                            }} type={`${eye[1] ? "text" : "password"}`} id="password1" className={`px-1 outline-0 ${password[1] ? "border-red-500" : "border-black"} border w-full h-9 rounded-sm mb-4`}/>
                                        </div>
                                    </label>
                                    <label htmlFor="check" className="flex gap-x-1 items-center">
                                        <input onChange={(e :React.ChangeEvent<HTMLInputElement>)=>{
                                            const checked = e.target.checked
                                            setIsChecked(checked)
                                        }} id="check" type="checkbox"/>
                                        <Link className="text-gray-500" href={"/"}>Terms and Conditions</Link>
                                    </label>
                                </div>
                                <div className="flex justify-between">
                                    <button onClick={()=>setStep(2)} className="cursor-pointer hover:bg-purple-500 hover:text-purple-900 duration-300 bg-purple-900 text-white font-fira px-3 py-1 rounded-sm">Back</button>
                                    <button onClick={handleSignUp} className="cursor-pointer hover:bg-purple-500 hover:text-purple-900 duration-300 bg-purple-900 text-white font-fira px-3 py-1 rounded-sm">Submit</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ):(
                <div className="w-200 flex h-115 mx-auto my-auto bg-purple-50 shadow-sm backdrop-blur-md shadow-gray-400">
                    <div className="w-full h-full flex">
                        <div className="w-full px-5 flex-1/2 flex-col flex justify-center items-center rounded-t-sm bg-purple-950">
                            <h2 className="text-white mb-5 font-montserrat text-2xl font-bold ">impact</h2>
                            <p className="mb-4 text-gray-300 text-center font-light text-sm font-fira">"Share your story, dive into new posts, conversations, and connections. Sign in to keep the vibe alive"</p>
                            <p className="text-sm text-purple-400">Don't have an account? <button onClick={()=>setSign("up")} className="text-blue-500 cursor-pointer font-fira">Sign up</button></p>
                        </div>
                        <div className="flex-1/2 flex flex-col px-5 my-auto">
                            <h2 className="text-gray-900 w-full text-center mb-5 font-montserrat text-lg font-bold ">Sign in</h2>
                            <label htmlFor="mail" className="relative">
                                <input onInput={(e :React.ChangeEvent<HTMLInputElement>)=>{
                                    const value = e.target.value
                                    const oldData = {...signData}
                                    oldData.mail = value
                                    setSignData(oldData)
                                }} type="email" placeholder="Email" id="mail" className="px-3 outline-0 w-full border h-9 rounded-full mb-4"/>
                                <Mail className="stroke-gray-400 absolute top-0 right-0 border-l h-9 px-3 w-10 rounded-r-full border-l-gray-400"/>
                            </label>
                            <label htmlFor="passwords" className="relative">
                                <input onInput={(e :React.ChangeEvent<HTMLInputElement>)=>{
                                    const value = e.target.value
                                    const oldData = {...signData}
                                    oldData.password = value
                                    setSignData(oldData)
                                }} type="password" placeholder="Password" id="paswords" className="px-3 outline-0 w-full border h-9 rounded-full"/>
                                <LockKeyhole className="stroke-gray-400 absolute top-0 right-0 border-l h-9 px-3 w-10 rounded-r-full border-l-gray-400"/>
                            </label>
                            <Link href="/" className="mb-2 text-right w-full font-roboto text-sm">Forgot password?</Link>
                            <div className="w-full mb-4">
                                <button onClick={handleLogin} type="submit" className="cursor-pointer hover:bg-purple-500 hover:text-purple-900 duration-300 bg-purple-900 text-white text-lg font-fira w-full py-2 rounded-full">Sign in</button>
                            </div>
                            <fieldset className="border-t">
                                <legend className="text-center font-montserrat">or sign in with</legend>
                                <div className="flex gap-x-2 justify-center mt-4">
                                    <button className="cursor-pointer">
                                        <img src="/images/google.png" alt="google logo" className="w-8 bg-gray-300 rounded-sm" />
                                    </button>
                                    <button className="cursor-pointer">
                                        <img src="/images/github.png" alt="github logo" className="w-8 bg-gray-300 rounded-sm"/>
                                    </button>
                                    <button className="cursor-pointer">
                                        <img src="/images/x.png" alt="" className="w-8 bg-gray-300 p-1 rounded-sm"/>
                                    </button>
                                </div>
                            </fieldset>
                        </div>
                    </div>
                </div>
            )}   
        </div>
    )
}