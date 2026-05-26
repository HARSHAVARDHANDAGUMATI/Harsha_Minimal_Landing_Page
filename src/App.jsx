import Navbar from './components/layout/Navbar'
import heroIllustration from './assets/Images/Hero Section Illustration.jpeg.png'
import footerLogoImage from './assets/Images/footer logo.png'
import clientLogo1 from './assets/Images/Client logo 1.png'
import clientLogo2 from './assets/Images/Client logo 2.png'
import clientLogo3 from './assets/Images/Client logo 3.png'
import clientLogo4 from './assets/Images/Client logo 4.png'
import clientLogo5 from './assets/Images/Client logo 5.png'
import clientLogo6 from './assets/Images/Client logo 6.png'
import clientLogo7 from './assets/Images/Client logo 7.png'
import unseenPixelgradeIllustration from './assets/Images/pixelgrade.png'
import siteFooterIllustration from './assets/Images/How to change site footer like we did.png'
import customersImage from './assets/Images/Customers.png'
import communityUpdateImage1 from './assets/Images/Community Updates 1.png'
import communityUpdateImage2 from './assets/Images/Community Updates 2.png'
import communityUpdateImage3 from './assets/Images/Community Updates 3.png'
import membersCountIcon from './assets/Images/members.png'
import clubsCountIcon from './assets/Images/clubs.png'
import eventBookingsCountIcon from './assets/Images/event bookings.png'
import paymentsCountIcon from './assets/Images/payments.png'
import instagramIcon from './assets/Images/instagram logo.png'
import ballIcon from './assets/Images/ball icon.png'
import twitterIcon from './assets/Images/twitter logo.png'
import youtubeIcon from './assets/Images/youtube icon.png'
import clubsAndGroupsIcon from './assets/Images/clubs and groups.png'
import membershipOrganizationIcon from './assets/Images/membership organization.png'
import nationalAssociationsIcon from './assets/Images/National Associations.png'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { useState, useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import './App.css'

const clientLogos = [
  { src: clientLogo1, alt: 'Client logo 1' },
  { src: clientLogo2, alt: 'Client logo 2' },
  { src: clientLogo3, alt: 'Client logo 3' },
  { src: clientLogo4, alt: 'Client logo 4' },
  { src: clientLogo5, alt: 'Client logo 5' },
  { src: clientLogo6, alt: 'Client logo 6' },
  { src: clientLogo7, alt: 'Client logo 7' },
]

const communityCards = [
  {
    title: 'Membership Organisations',
    description:
      'Our membership management software provides full automation of membership renewals and payments',
    icon: 'members',
  },
  {
    title: 'National Associations',
    description:
      'Our membership management software provides full automation of membership renewals and payments',
    icon: 'building',
  },
  {
    title: 'Clubs And Groups',
    description:
      'Our membership management software provides full automation of membership renewals and payments',
    icon: 'hands',
  },
]

const stats = [
  { value: '2,245,341', label: 'Members', icon: 'users' },
  { value: '46,328', label: 'Clubs', icon: 'hands' },
  { value: '828,867', label: 'Event Bookings', icon: 'event' },
  { value: '1,926,436', label: 'Payments', icon: 'card' },
]

const partnerLogos = clientLogos.slice(0, 6)

const updates = [
  {
    title: 'Creating Streamlined Safeguarding Processes with OneRen',
    image: communityUpdateImage1,
  },
  {
    title: 'What are your safeguarding responsibilities and how can you manage them?',
    image: communityUpdateImage2,
  },
  {
    title: 'Revamping the Membership Model with Triathlon Australia',
    image: communityUpdateImage3,
  },
]

const footerCompanyLinks = [
  'About us',
  'Blog',
  'Contact us',
  'Pricing',
  'Testimonials',
]

const footerSupportLinks = [
  'Help center',
  'Terms of service',
  'Legal',
  'Privacy policy',
  'Status',
]

function CommunityIcon({ type }) {
  const iconMap = {
    members: membershipOrganizationIcon,
    building: nationalAssociationsIcon,
    hands: clubsAndGroupsIcon,
  }

  return <img src={iconMap[type] ?? membershipOrganizationIcon} alt="" />
}

function StatIcon({ type }) {
  const iconMap = {
    users: membersCountIcon,
    hands: clubsCountIcon,
    event: eventBookingsCountIcon,
    card: paymentsCountIcon,
  }

  return <img src={iconMap[type] ?? membersCountIcon} alt="" />
}

function HeroIllustration() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <img
        className="hero-visual__image"
        src={heroIllustration}
        alt="Illustration of a developer working with product screens"
      />
    </div>
  )
}

function FeatureIllustration({ variant }) {
  if (variant === 'unlock' || variant === 'footer') {
    const image = variant === 'unlock'
      ? unseenPixelgradeIllustration
      : siteFooterIllustration
    const alt = variant === 'unlock'
      ? 'Illustration for the unseen of spending three years at Pixelgrade'
      : 'Illustration for how to design your site footer like we did'

    return (
      <div
        className={`feature-visual feature-visual--image ${
          variant === 'footer' ? 'feature-visual--footer-image' : 'feature-visual--unlock-image'
        }`}
        aria-hidden="true"
      >
        <img
          className="feature-visual__image"
          src={image}
          alt={alt}
        />
      </div>
    )
  }

  return (
    <div className={`feature-visual feature-visual--${variant}`} aria-hidden="true">
      <div className="feature-visual__base" />
      <div className="feature-visual__device">
        <div className="feature-visual__device-bar" />
        <div className="feature-visual__device-content">
          <span />
          <span />
          <span />
        </div>
        <div className="feature-visual__device-button" />
      </div>
      <div className="feature-visual__person feature-visual__person--left" />
      <div className="feature-visual__person feature-visual__person--right" />
      {variant === 'footer' ? <div className="feature-visual__lock" /> : null}
    </div>
  )
}

function FooterBrand() {
  return (
    <span className="footer-brand" aria-hidden="true">
      <img className="footer-brand__image" src={footerLogoImage} alt="Nexcent" />
      <span className="footer-brand__text">Nexcent</span>
    </span>
  )
}

function App() {
  const [currentView, setCurrentView] = useState('home')

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    })
  }, [])

  return (
    <div className="app-shell">
      <Navbar onNavigate={setCurrentView} />
      <main className="app-main">
        {currentView === 'login' && <Login onNavigate={setCurrentView} />}
        {currentView === 'signup' && <Signup onNavigate={setCurrentView} />}
        {currentView === 'home' && (
          <>
        <section className="hero-section" id="home">
          <div className="hero-section__content">
            <div className="hero-section__copy" data-aos="fade-up">
              <div className="hero-section__text">
                <h1>
                  Lessons and insights
                  <span>from 8 years</span>
                </h1>
                <p>
                  Where to grow your business as a photographer: site or social
                  media?
                </p>
              </div>
              <a className="button button--primary button--hero" href="#signup" onClick={(e) => { e.preventDefault(); setCurrentView('signup'); }}>
                Register
              </a>
            </div>
            <div data-aos="fade-left" data-aos-delay="200">
              <HeroIllustration />
            </div>
          </div>
        </section>

        <section className="clients-section" id="service" data-aos="fade-up">
          <div className="clients-section__content">
            <div className="section-heading">
              <h2>Our Clients</h2>
              <p>We have been working with some Fortune 500+ clients</p>
            </div>
            <div className="client-logos" aria-label="Client logos">
              {clientLogos.map((logo, index) => (
                <div className="client-logo" key={`${logo.alt}-${index}`} data-aos="zoom-in" data-aos-delay={index * 100}>
                  <img src={logo.src} alt={logo.alt} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="community-section" id="feature" data-aos="fade-up">
          <div className="section-heading section-heading--narrow">
            <h2>Manage your entire community in a single system</h2>
            <p>Who is Nextcent suitable for?</p>
          </div>
          <div className="community-grid">
            {communityCards.map((card, index) => (
              <article className="community-card" key={card.title} data-aos="fade-up" data-aos-delay={index * 150}>
                <div className="community-card__icon">
                  <CommunityIcon type={card.icon} />
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="feature-section feature-section--plain" id="product" data-aos="fade-up">
          <div className="feature-section__visual" data-aos="fade-right">
            <FeatureIllustration variant="unlock" />
          </div>
          <div className="feature-section__content" data-aos="fade-left">
            <div className="feature-section__text">
              <h2>The unseen of spending three years at Pixelgrade</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.
                
                
                
              </p>
            </div>
            <a className="button button--primary button--hero" href="#learn-more">
              Learn More
            </a>
          </div>
        </section>

        <section className="stats-section" data-aos="fade-up">
          <div className="stats-section__intro">
            <h2>
              Helping a local
              <span>business reinvent itself</span>
            </h2>
            <p>We reached here with our hard work and dedication</p>
          </div>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div className="stat-card" key={stat.label} data-aos="zoom-in" data-aos-delay={index * 100}>
                <div className="stat-card__icon">
                  <StatIcon type={stat.icon} />
                </div>
                <div className="stat-card__content">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="feature-section feature-section--plain feature-section--footer" id="faq" data-aos="fade-up">
          <div className="feature-section__visual" data-aos="fade-right">
            <FeatureIllustration variant="footer" />
          </div>
          <div className="feature-section__content" data-aos="fade-left">
            <div className="feature-section__text">
              <h2>How to design your site footer like we did</h2>
              <p>
                Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.
                
                
                
              </p>
            </div>
            <a className="button button--primary button--hero" href="#learn-more">
              Learn More
            </a>
          </div>
        </section>

        <section className="testimonial-section" id="testimonial" data-aos="fade-up">
          <div className="testimonial-media" data-aos="fade-right">
            <img
              className="testimonial-media__image"
              src={customersImage}
              alt="Customer testimonial illustration"
            />
          </div>
          <div className="testimonial-content" data-aos="fade-left">
            <p className="testimonial-quote">
              Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.
              
              
              
              
              
            </p>
            <div className="testimonial-meta">
              <strong>Tim Smith</strong>
              <span>British Dragon Boat Racing Association</span>
            </div>
            <div className="testimonial-partners">
              <div className="testimonial-partners__logos">
                {partnerLogos.map((logo) => (
                  <span key={logo.alt}>
                    <img src={logo.src} alt={logo.alt} />
                  </span>
                ))}
              </div>
              <a className="testimonial-link" href="#customers">
                Meet all customers
                <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
          </div>
        </section>

        <section className="updates-section" data-aos="fade-up">
          <div className="section-heading section-heading--updates">
            <h2>Caring is the new marketing</h2>
            <p>
              The Nexcent blog is the best place to read about the latest
              membership insights, trends and more. See who&apos;s joining the
              community, read about how our community are increasing their
              membership income and lot&apos;s more.
            </p>
          </div>
          <div className="updates-grid">
            {updates.map((item, index) => (
              <article className="update-card" key={item.title} data-aos="fade-up" data-aos-delay={index * 150}>
                <img
                  className="update-card__image"
                  src={item.image}
                  alt={item.title}
                />
                <div className="update-card__content">
                  <h3>{item.title}</h3>
                  <a className="update-card__link" href="#readmore">
                    Readmore
                    <span aria-hidden="true">-&gt;</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="site-footer" data-aos="fade-in">
          <section className="site-footer__cta">
            <h2>Pellentesque suscipit fringilla libero eu.</h2>
            <a className="site-footer__cta-button" href="#demo">
              <span>Get a Demo</span>
              <span aria-hidden="true">-&gt;</span>
            </a>
          </section>

          <section className="site-footer__main">
            <div className="site-footer__company">
              <a className="site-footer__brand-link" href="#home" aria-label="Nexcent home">
                <FooterBrand />
              </a>
              <div className="site-footer__copyright">
                <p>Copyright © 2020 Nexcent ltd.</p>
                <p>All rights reserved</p>
              </div>
              <div className="site-footer__socials" aria-label="Social links">
                <a href="#instagram" aria-label="Instagram">
                  <img src={instagramIcon} alt="" />
                </a>
                <a href="#ball" aria-label="Ball">
                  <img src={ballIcon} alt="" />
                </a>
                <a href="#twitter" aria-label="Twitter">
                  <img src={twitterIcon} alt="" />
                </a>
                <a href="#youtube" aria-label="YouTube">
                  <img src={youtubeIcon} alt="" />
                </a>
              </div>
            </div>

            <div className="site-footer__links">
              <div className="site-footer__column">
                <h3>Company</h3>
                <ul>
                  {footerCompanyLinks.map((link) => (
                    <li key={link}>
                      <a href="#company">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="site-footer__column">
                <h3>Support</h3>
                <ul>
                  {footerSupportLinks.map((link) => (
                    <li key={link}>
                      <a href="#support">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="site-footer__column site-footer__column--wide">
                <h3>Stay up to date</h3>
                <form className="site-footer__subscribe">
                  <input type="email" placeholder="Your email address" aria-label="Your email address" />
                  <button type="submit" aria-label="Send">
                    <span>➤</span>
                  </button>
                </form>
              </div>
            </div>
          </section>
        </footer>
          </>
        )}
      </main>
    </div>
  )
}

export default App
