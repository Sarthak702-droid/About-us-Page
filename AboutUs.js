import React from 'react';
import './AboutUs.css';
import Hero from './Hero';
import ProblemStatement from './ProblemStatement';
import OurSolution from './OurSolution';
import KeyFeatures from './KeyFeatures';
import OurImpact from './OurImpact';
import TargetAudience from './TargetAudience';

const AboutUs = () => {
  return (
    <div className="about-us">
      <Hero />
      <ProblemStatement />
      <OurSolution />
      <KeyFeatures />
      <OurImpact />
      <TargetAudience />
    </div>
  );
};

export default AboutUs;
