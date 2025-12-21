import React from 'react';
import { 
  Syringe, 
  HeartPulse, 
  Pill, 
  Brain, 
  Stethoscope, 
  FlaskConical 
} from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      title: "Dental Surgery",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
      icon: <Syringe size={40} className="text-[#1fbde1]" />,
    },
    {
      title: "Cardiology",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
      icon: <HeartPulse size={40} className="text-[#1fbde1]" />,
    },
    {
      title: "Dermatology",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
      icon: <Pill size={40} className="text-[#1fbde1]" />,
    },
    {
      title: "Neurology",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
      icon: <Brain size={40} className="text-[#1fbde1]" />,
    },
    {
      title: "General Surgery",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
      icon: <Stethoscope size={40} className="text-[#1fbde1]" />,
    },
    {
      title: "Laboratory Test",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
      icon: <FlaskConical size={40} className="text-[#1fbde1]" />,
    },
  ];

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header Section */}
        <div className="mb-16">
          <span className="text-[#1fbde1] font-bold tracking-wider uppercase text-sm">
            Best Practice Care!
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">
            We Offer Different Services To <br className="hidden md:block" /> Improve Your Health
          </h2>
          <div className="w-20 h-1 bg-[#1fbde1] mx-auto rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-10 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-gray-100 text-left hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1e3a5f] mb-4">
                {service.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Text */}
        <p className="text-gray-600 text-sm">
          Join Our conference & events know more us also be careful myself{" "}
          <a href="#" className="text-[#1fbde1] font-bold hover:underline">
            Join us here
          </a>
        </p>
      </div>
    </section>
  );
};

export default ServicesSection;