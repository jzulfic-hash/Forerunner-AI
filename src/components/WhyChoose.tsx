import { Clock, MessageSquare, Link2, Users } from 'lucide-react';

export default function WhyChoose() {
  const features = [
    {
      icon: Clock,
      title: 'Always-On Support',
      description: 'Your AI receptionist never sleeps, never takes breaks, and handles inquiries 24/7.',
    },
    {
      icon: MessageSquare,
      title: 'Instant Customer Response',
      description: 'No more missed calls or delayed replies. Respond to customers instantly, every time.',
    },
    {
      icon: Link2,
      title: 'Integrated With Your Tools',
      description: 'Seamlessly connects with your existing software, CRM, and business tools.',
    },
    {
      icon: Users,
      title: 'Built for Real Small Businesses',
      description: 'Not Tech Experts — designed for business owners who want results, not complexity.',
    },
  ];

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Why Choose{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
              Forerunner AI
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Purpose-built automation that works for your business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/40 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-600/0 group-hover:from-cyan-500/5 group-hover:to-blue-600/5 rounded-2xl transition-all duration-300"></div>

                <div className="relative flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-cyan-500/30">
                    <Icon size={28} className="text-cyan-400" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
