import { useState } from 'react'
import Logo from '../components/common/Logo'

export default function Login({ onNavigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Logged in successfully (demo)')
    onNavigate('home')
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>
            <Logo />
          </a>
          <h2>Welcome back</h2>
          <p>Please enter your details to sign in.</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="button button--primary button--full">Sign In</button>
        </form>
        <p className="auth-footer">
          Don't have an account? <button type="button" onClick={() => onNavigate('signup')} className="auth-link">Sign up</button>
        </p>
      </div>
    </div>
  )
}
