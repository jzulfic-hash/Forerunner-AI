import { useState } from 'react';
import { Send, Check, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    businessName: '',
    email: '',
    phone: '',
    website: '',
    teamSize: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'fading'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([
          {
            first_name: formData.firstName,
            last_name: formData.lastName,
            business_name: formData.businessName,
            email: formData.email,
            phone_number: formData.phone,
            website: formData.website || null,
            team_size: formData.teamSize,
          },
        ]);

      if (error) {
        throw error;
      }

      setStatus('success');
      setFormData({
        firstName: '',
        lastName: '',
        businessName: '',
        email: '',
        phone: '',
        website: '',
        teamSize: '',
      });

      setTimeout(() => setStatus('fading'), 1500);
      setTimeout(() => setStatus('idle'), 2000);
    } catch (error) {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 via-blue-900/5 to-transparent"></div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Level Up Your Business
          </h2>
          <p className="text-xl text-gray-400">
            Stop leaving money on the table. Fill out the form below and we'll show you exactly how to automate the chaos so you can scale without the headaches.
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 md:p-12 relative">
          <form onSubmit={handleSubmit} className={`space-y-6 transition-all duration-300 ${status === 'success' ? 'blur-sm pointer-events-none' : ''}`}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-semibold text-gray-300 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-200"
                  placeholder="John"
                />
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-semibold text-gray-300 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-200"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div>
              <label htmlFor="businessName" className="block text-sm font-semibold text-gray-300 mb-2">
                Business Name *
              </label>
              <input
                type="text"
                id="businessName"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-900/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-200"
                placeholder="Acme Corp"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-200"
                  placeholder="john@acme.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-300 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-200"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            <div>
              <label htmlFor="website" className="block text-sm font-semibold text-gray-300 mb-2">
                Website (Optional)
              </label>
              <input
                type="url"
                id="website"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-900/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-200"
                placeholder="https://acme.com"
              />
            </div>

            <div>
              <label htmlFor="teamSize" className="block text-sm font-semibold text-gray-300 mb-2">
                Team Size *
              </label>
              <select
                id="teamSize"
                name="teamSize"
                value={formData.teamSize}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-900/50 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all duration-200"
              >
                <option value="">Select team size</option>
                <option value="1-3">1-3</option>
                <option value="4-10">4-10</option>
                <option value="11-25">11-25</option>
                <option value="25+">25+</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 border border-cyan-400/30 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {status === 'loading' ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Sending...</span>
                </>
              ) : status === 'success' ? (
                <>
                  <Check size={20} />
                  <span>Sent Successfully!</span>
                </>
              ) : status === 'error' ? (
                <>
                  <AlertCircle size={20} />
                  <span>Failed - Try Again</span>
                </>
              ) : (
                <>
                  <span>Send to Forerunner AI</span>
                  <Send size={20} />
                </>
              )}
            </button>

            {status === 'error' && errorMessage && (
              <p className="text-red-400 text-center text-sm">{errorMessage}</p>
            )}
          </form>

          {(status === 'success' || status === 'fading') && (
            <div className="absolute inset-0 flex items-center justify-center z-20 animate-fadeIn">
              <div className={`bg-gradient-to-br from-gray-900 to-gray-800 border border-green-500/30 rounded-xl p-6 shadow-2xl shadow-green-500/20 max-w-sm mx-4 animate-scaleIn transition-opacity duration-500 ${status === 'fading' ? 'opacity-0' : 'opacity-100'}`}>
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center animate-pulse shadow-[0_0_35px_rgba(19,235,92,0.7)]" style={{ backgroundColor: 'rgba(19, 235, 92, 0.35)' }}>
                      <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(19,235,92,0.9)]" style={{ backgroundColor: 'rgba(19, 235, 92, 0.55)' }}>
                        <Check size={32} className="animate-checkmark drop-shadow-[0_0_20px_rgba(19,235,92,1)] stroke-[3]" style={{ color: '#13EB5C' }} />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                      Excellent first step!
                    </h3>
                    <p className="text-base text-gray-300">
                      We'll be in touch.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
