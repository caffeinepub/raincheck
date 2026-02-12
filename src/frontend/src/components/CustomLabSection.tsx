import { Package, Upload, Eye } from 'lucide-react';

export default function CustomLabSection() {
  const steps = [
    {
      icon: Package,
      title: 'Choose Base',
      description: 'Umbrella/Raincoat',
    },
    {
      icon: Upload,
      title: 'Upload Logo / Type Text',
      description: 'e.g., "Class of 2026"',
    },
    {
      icon: Eye,
      title: 'Preview',
      description: 'See your design',
    },
  ];

  return (
    <section id="custom" className="py-20 px-6 bg-gradient-to-b from-white to-sky-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Make It Yours (Custom Print)
          </h2>
          <p className="text-xl text-gray-600">
            Create personalized rainwear for your school or class
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-sky-100"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center font-black text-xl text-gray-900 shadow-lg">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 bg-sky-100 rounded-2xl flex items-center justify-center">
                    <Icon className="w-10 h-10 text-sky-600" strokeWidth={2} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-center font-medium">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
