import { useState } from 'react'
import Logo from '../components/common/Logo'

export default function Signup({ onNavigate }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // Password strength logic
  const calculateStrength = (pass) => {
    let score = 0
    if (!pass) return score
    if (pass.length >= 8) score += 1
    if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) score += 1
    if (/\d/.test(pass)) score += 1
    if (/[^a-zA-Z0-9]/.test(pass)) score += 1
    return score
  }

  const strength = calculateStrength(password)
  
  const getStrengthLabel = () => {
    switch (strength) {
      case 0: return ''
      case 1: return 'Weak'
      case 2: return 'Fair'
      case 3: return 'Good'
      case 4: return 'Strong'
      default: return ''
    }
  }

  const getStrengthColor = () => {
    switch (strength) {
      case 1: return '#ff4d4f'
      case 2: return '#faad14'
      case 3: return '#52c41a'
      case 4: return '#4caf4f'
      default: return '#e8e8e8'
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      alert("Passwords don't match!")
      return
    }
    alert('Signed up successfully (demo)')
    onNavigate('home')
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>
            <Logo />
          </a>
          <h2>Create an account</h2>
          <p>Join our community today.</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input 
              type="text" 
              id="name" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
              placeholder="Enter your name"
            />
          </div>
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
              placeholder="Create a password"
            />
            {password && (
              <div className="password-strength">
                <div className="strength-bars">
                  {[1, 2, 3, 4].map(level => (
                    <div 
                      key={level} 
                      className="strength-bar" 
                      style={{ 
                        backgroundColor: level <= strength ? getStrengthColor() : '#e8e8e8' 
                      }}
                    />
                  ))}
                </div>
                <span className="strength-label" style={{ color: getStrengthColor() }}>
                  {getStrengthLabel()}
                </span>
              </div>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input 
              type="password" 
              id="confirmPassword" 
              value={confirmPassword} 
              onChange={e => setConfirmPassword(e.target.value)} 
              required 
              placeholder="Confirm your password"
            />
            {confirmPassword && password !== confirmPassword && (
              <p className="error-text">Passwords do not match</p>
            )}
          </div>
          <button type="submit" className="button button--primary button--full" disabled={password !== confirmPassword || strength === 0}>
            Sign Up
          </button>
        </form>
        <p className="auth-footer">
          Already have an account? <button type="button" onClick={() => onNavigate('login')} className="auth-link">Log in</button>
        </p>
      </div>
    </div>
  )
}
