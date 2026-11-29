import FormGroup from '../../../components/ui/FormGroup'
import { GlassFold } from '../../../components/ui/glass-fold'
import { Link, useNavigate } from "react-router";
import { useAuth } from '../hooks/useAuth';
import { useState } from 'react';

const Register = () => {

  const {handleRegister, loading} = useAuth()

  const nevigate = useNavigate()

  const [email, setEmail] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()

    await handleRegister({username, email, password})

    nevigate("/")
  }
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#06081e]">
      <GlassFold className="absolute inset-0" />
      <div className="relative z-10 flex min-h-screen items-center justify-center text-white">
        
        <div className='bg-black w-80 h-100 rounded-3xl p-4'>
            <h1 className= 'text-2xl font-bold'>Register Here</h1>
            <form onSubmit={handleSubmit} 
            className='mt-4'>
                <FormGroup
                  value={username}
                  onChange={(e)=> setUsername(e.target.value)}
                  label="Username" 
                  placeholder="Enter your username" 
                  className=''
                />
                <FormGroup
                  value={email}
                  onChange={(e)=> setEmail(e.target.value)} 
                  label="Email" 
                  placeholder="Enter your email" 
                  className='mt-2'
                />
                <FormGroup 
                  value={password}
                  onChange={(e)=> setPassword(e.target.value)}
                  label="Password" 
                  placeholder="Enter the password" 
                  className='mt-2'
                />
                <button className='border-2 p-2 cursor-pointer rounded-2xl px-6 font-bold ml-22 mt-8 shrink-2'
                type='submit'>Register</button>
            </form>
            <p className='mt-6'>Already have an account?  <Link className='text-amber-100' to="/login">login</Link> </p>
        </div>

      </div>
    </main>
  )
}

export default Register