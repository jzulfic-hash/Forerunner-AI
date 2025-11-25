import { Search, Cpu, Zap } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: 'Chat with Us',
      description: 'Let\'s identify business operations we can automate',
      color: 'from-cyan-400 to-cyan-600',
      shadowColor: 'shadow-cyan-500/50',
    },
    {
      icon: Cpu,
      title: 'We implement your AI Receptionist',
      description: 'We build it, test it, deploy it, maintain it.',
      color: 'from-blue-400 to-blue-600',
      shadowColor: 'shadow-blue-500/50',
    },
    {
      icon: Zap,
      title: 'You Get Your Time Back',
      description: 'You\'re free to focus on what makes you more money.',
      color: 'from-purple-400 to-purple-600',
      shadowColor: 'shadow-purple-500/50',
    },
  ];

  return (
    <section id="how-it-works" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Three simple steps to transform your business operations
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>

                <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/40 transition-all duration-300 h-full">
                  <div className="absolute top-4 right-4 text-6xl font-bold text-cyan-500/10">
                    0{index + 1}
                  </div>

                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg ${step.shadowColor}`}
                  >
                    <Icon size={32} className="text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4">
                    {step.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {step.description}
                  </p>

                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-6 transform -translate-y-1/2">
                      <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
