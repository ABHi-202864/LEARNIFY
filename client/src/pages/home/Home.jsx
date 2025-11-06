import React from 'react'
import {useNavigate} from 'react-router-dom'
import './Home.css'
import Testimonials from '../../components/testimonials/Testimonials'
import Footer from '../../components/footer/Footer'

const Home = () => {
  const navigate = useNavigate()
  return (
    <>
      <div>
        <div className='home'>
          <div className='home-content'>
            <h1>Welcome to our E-learning Platform</h1>
            <p>Lear, Grow, Excel</p>
            <button onClick={()=>navigate("/courses")}>Get Started</button>
          </div>
        </div>
        <Testimonials />
        <Footer/>
      </div>
      
    </>
  )
}

export default Home
