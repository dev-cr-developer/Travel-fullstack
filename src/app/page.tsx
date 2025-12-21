import React from 'react'
import Layout from '../components/Shared/Shared/page'
import HeroBanner from '../components/Home/Hero/page'
import AboutSection from '../components/Home/About/page'
import HealthCareSection from '../components/Home/Health/page'
import Testimonial from '../components/Home/Testimonial/page'
import PropertyLocation from '../components/Home/Varities/Page'
import Subscribe from '../components/Home/Subscribe/page'
import HealthcareInfoCards from '../components/Home/Contact/page'
import ServicesSection from '../components/Home/Offer/page'
import MedicalServices from '../components/Home/Why-us/page'
import FAQSection from '../components/Home/Faq/page'
const Home = () => {
  return (
    <div>
<Layout>
<>
<HeroBanner/>
<PropertyLocation/>
<AboutSection/>
<HealthcareInfoCards/>
<ServicesSection/>
<MedicalServices/>
<HealthCareSection/>
<Testimonial/>
<Subscribe/>
<FAQSection/>


</>
</Layout>

    </div>
  )
}

export default Home