import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Heart, MessageCircle, Shield, Users, Clock, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: MessageCircle,
      title: 'AI-Powered Chat',
      description: 'Get immediate support from our trained AI crisis intervention specialist',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Shield,
      title: 'Crisis Assessment',
      description: 'Advanced risk assessment to provide appropriate support and resources',
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: Users,
      title: 'Professional Support',
      description: 'Connect with mental health professionals when needed',
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock support whenever you need it most',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Lock,
      title: 'Private & Secure',
      description: 'Your conversations are confidential and protected',
      color: 'from-indigo-500 to-blue-600'
    },
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'Empathetic support designed to help you through difficult times',
      color: 'from-pink-500 to-rose-600'
    }
  ];

  const emergencyContacts = [
    {
      name: 'National Suicide Prevention Lifeline',
      phone: '988',
      description: '24/7 free and confidential support'
    },
    {
      name: 'Crisis Text Line',
      text: 'HOME to 741741',
      description: 'Text-based crisis support'
    },
    {
      name: 'Emergency Services',
      phone: '911',
      description: 'For immediate life-threatening situations'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              You're Not Alone
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Get immediate, confidential support from our AI-powered crisis intervention specialist. 
              We're here to help you through difficult times.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <Link
                  to="/chat"
                  className="btn btn-primary text-lg px-8 py-4"
                >
                  <MessageCircle className="w-6 h-6" />
                  Start Chat
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="btn btn-primary text-lg px-8 py-4"
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/login"
                    className="btn btn-secondary text-lg px-8 py-4"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              How We Can Help
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Our comprehensive crisis intervention system provides multiple layers of support 
              to ensure you get the help you need.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card hover:transform hover:scale-105 transition-transform duration-300"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Emergency Contacts Section */}
      <section className="py-20 px-4 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Emergency Resources
            </h2>
            <p className="text-xl text-white/80">
              If you're in immediate crisis, please contact these resources right away.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {emergencyContacts.map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {contact.name}
                </h3>
                {contact.phone && (
                  <p className="text-2xl font-bold text-blue-600 mb-2">
                    {contact.phone}
                  </p>
                )}
                {contact.text && (
                  <p className="text-lg font-semibold text-blue-600 mb-2">
                    {contact.text}
                  </p>
                )}
                <p className="text-gray-600 text-sm">
                  {contact.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Get Help?
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Start a conversation with our AI specialist or explore our resources. 
              Remember, it's okay to ask for help.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/chat"
                className="btn btn-primary text-lg px-8 py-4"
              >
                <MessageCircle className="w-6 h-6" />
                Start Chat
              </Link>
              <Link
                to="/resources"
                className="btn btn-secondary text-lg px-8 py-4"
              >
                <Shield className="w-6 h-6" />
                View Resources
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home; 