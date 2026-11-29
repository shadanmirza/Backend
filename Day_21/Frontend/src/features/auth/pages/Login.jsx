import FormGroup from '../../../components/ui/FormGroup'
import { GlassFold } from '../../../components/ui/glass-fold'
import { Link, useNavigate } from "react-router";
import { useAuth } from '../hooks/useAuth';
import { useState } from 'react';


const Login = () => {

  const { handleLogin, loading } = useAuth()

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()
    await handleLogin({email,password})
    navigate("/")
  }
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#06081e]">
      <GlassFold className="absolute inset-0" />
      <div className="relative z-10 flex min-h-screen items-center justify-center text-white">
        
        <div className='bg-black w-80 h-90 rounded-3xl p-4'>
            <h1 className= 'text-2xl font-bold'>login here</h1>
            <form
                onSubmit={handleSubmit} 
                className='mt-4'>
                <FormGroup
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)} 
                  label="Email" 
                  placeholder="Enter your email" 
                  className=''
                />
                <FormGroup 
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  label="Password" 
                  placeholder="Enter the password" 
                  className='mt-2'
                />
                <button className='border-2 p-2 cursor-pointer rounded-2xl px-6 font-bold ml-22 mt-14 shrink-2'
                type='submit'>Login</button>
            </form>
            <p className='mt-6'>Create new account?  <Link className='text-amber-100' to="/register">Register</Link> </p>
        </div>

      </div>
    </main>
  )
}

export default Login
