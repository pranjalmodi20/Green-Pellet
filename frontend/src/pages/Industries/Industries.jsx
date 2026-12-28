import React from 'react';
import IndustriesHero from '../../components/industries/IndustriesHero';
import IndustryGrid from '../../components/industries/IndustryGrid';
import DetailedSectors from '../../components/industries/DetailedSectors';
import IndustriesCTA from '../../components/industries/IndustriesCTA';
import usePublicData from '../../hooks/usePublicData';

const DEFAULT_INDUSTRIES_CONFIG = {
  hero: {
    badge: 'GLOBAL INDUSTRIAL IMPACT',
    title: "Powering the World's Leading Industries.",
    subtitle: "From pharmaceutical precision to the scale of global FMCG manufacturing, we provide high-performance biomass solutions that define the next generation of industrial energy.",
    bgImage: '/images/industries-hero.png'
  },
  detailedSectors: {
    title: 'Tailored for your scale.',
    description: 'Our engineering team works with your plant managers to retrofit or design boilers that maximize the output of our premium biomass pellets.',
    sectors: [
      {
        title: 'CHEMICAL PLANTS',
        description: 'High-temp stability for synthetic processes and thermal cracking units.',
        features: ['Temperature Control', 'Low Ash Residue', '24/7 Bulk Supply']
      },
      {
        title: 'TEXTILE UNITS',
        description: 'Consistent steam for dyeing, printing, and fabric finishing lines.',
        features: ['Moisture Stability', 'High Calorific Value', 'Eco-Label Compliance']
      },
      {
        title: 'DAIRY INDUSTRY',
        description: 'Hygienic energy production for pasteurization and spray drying.',
        features: ['Pure Combustion', 'No Contaminants', 'Rapid Response Time']
      },
      {
        title: 'INDUSTRIAL PLANTS',
        description: 'General heavy utility requirements for decentralized power.',
        features: ['Scaleable Logistics', 'Custom Pellet Sizes', 'On-site Support']
      }
    ]
  },
  cta: {
    title: 'Transition Your Enterprise Today',
    subtitle: 'Join a global network of industrial leaders who have optimized their energy strategy with Green Pellets India.',
    button1Text: 'Request a Consultation',
    button1Link: '#',
    button2Text: 'Download Brochure',
    button2Link: '#'
  }
};

const Industries = () => {
  const { data: config } = usePublicData('/industries/config');
  const { data: industries } = usePublicData('/industries');
  const displayConfig = config && Object.keys(config).length ? config : DEFAULT_INDUSTRIES_CONFIG;

  return (
    <div className="w-full">

      {/* Hero Header */}
      <IndustriesHero config={displayConfig} />

      {/* Main Bento Grid */}
      <IndustryGrid industries={industries?.filter(industry => !industry.type)} />

      {/* Bottom detailed sectors list */}
      <DetailedSectors config={displayConfig} />

      {/* Full screen CTA */}
      <IndustriesCTA config={displayConfig} />
    </div>
  );
};

export default Industries;
