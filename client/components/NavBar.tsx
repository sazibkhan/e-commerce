"use client"
import { useRouter } from 'next/navigation'

const NavBar = () => {
    const rourer=useRouter()
    return (
        <div className='flex flex-row justify-between w-full h-10 bg-blue-950'>
            <div className='text-white font-bold text-lg p-2'>
                E-commerce
            </div>
            <div className="flex justify-end p-2 ">
                <div className="flex items-center space-x-4">
                    <button onClick={()=> rourer.push('/home')} className="text-white hover:text-blue-300">Home</button>
                    <button onClick={()=> rourer.push('/login')} className="text-white hover:text-blue-300">Login</button>
                    <button onClick={()=> rourer.push('/register')} className="text-white hover:text-blue-300">Register</button>
                    <button onClick={()=> rourer.push('/category')} className="text-white hover:text-blue-300">Category</button>
                    <button onClick={()=> rourer.push('/product')} className="text-white hover:text-blue-300">Product</button>
                </div>
            </div>
        </div>
    )
}

export default NavBar