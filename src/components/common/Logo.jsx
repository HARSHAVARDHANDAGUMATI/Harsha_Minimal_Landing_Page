import navbarLogo from '../../assets/Images/logo.jpeg'

function Logo() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <img className="brand-mark__image" src={navbarLogo} alt="Nexcent" />
      <span className="brand-mark__text">Nexcent</span>
    </span>
  )
}

export default Logo
