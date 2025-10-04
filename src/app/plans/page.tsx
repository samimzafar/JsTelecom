import React from 'react'
import InternetPlansTop from '../components/plansComponents/internetPlansTop/InternetPlansTop'
import InternetPlans from '../components/plansComponents/internetPlans/InternetPlans'

const PlansPage: React.FC = () => {
  return (
    <div>
      <InternetPlansTop/>
      <InternetPlans/>
      </div>
  )
}

export default PlansPage