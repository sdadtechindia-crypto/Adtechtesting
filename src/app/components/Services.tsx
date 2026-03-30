import { Megaphone, Code, BarChart, Smartphone, Target, Zap } from 'lucide-react';

const services = [
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'Comprehensive digital marketing strategies to reach your target audience and boost engagement.',
  },
  {
    icon: Code,
    title: 'Web Development',
    description: 'Custom web solutions built with modern technologies for optimal performance and user experience.',
  },
  {
    icon: BarChart,
    title: 'Analytics & Insights',
    description: 'Data-driven insights and analytics to measure performance and optimize your campaigns.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Solutions',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences.',
  },
  {
    icon: Target,
    title: 'Brand Strategy',
    description: 'Strategic brand positioning and messaging that resonates with your audience.',
  },
  {
    icon: Zap,
    title: 'Performance Marketing',
    description: 'ROI-focused marketing campaigns designed to deliver measurable business results.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600">
            We offer a comprehensive suite of digital solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <Icon className="text-blue-600 group-hover:text-white transition-colors" size={24} />
                </div>
                <h3 className="text-xl text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
