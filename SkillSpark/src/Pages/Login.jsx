import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const handleLogin = () => {
    navigate('/home')
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>SkillSpark</h1>
        <h2>Welcome Back</h2>

        <input type="email" placeholder="Enter Email" />
        <input type="password" placeholder="Enter Password" />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  )
}

export default Login