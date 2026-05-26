function Button({ children, href = '#', variant = 'primary', onClick }) {
  return (
    <a className={`button button--${variant}`} href={href} onClick={onClick}>
      {children}
    </a>
  )
}

export default Button
