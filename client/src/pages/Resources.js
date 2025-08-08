import React, { useState, useEffect } from 'react';
import { useChat } from '../contexts/ChatContext';
import { Phone, MessageCircle, Globe, Heart, AlertTriangle, Shield, Users, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const Resources = () => {
  const { getEmergencyResources } = useChat();
  const [resources, setResources] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadResources = async () => {
      try {
        const data = await getEmergencyResources();
        setResources(data);
      } catch (error) {
        console.error('Failed to load resources:', error);
      } finally {
        setLoading(false);
      }
    };

    loadResources();
  }, [getEmergencyResources]);

  const mentalHealthResources = [
    {
      title: 'Understanding Depression',
      description: 'Learn about the signs, symptoms, and treatment options for depression.',
      link: 'https://www.nimh.nih.gov/health/topics/depression',
      icon: Heart
    },
    {
      title: 'Anxiety Management',
      description: 'Practical techniques and strategies for managing anxiety and stress.',
      link: 'https://www.adaa.org/living-with-anxiety/managing-anxiety',
      icon: Shield
    },
    {
      title: 'Coping with Grief',
      description: 'Guidance on navigating the grieving process and finding support.',
      link: 'https://www.helpguide.org/articles/grief/coping-with-grief-and-loss.htm',
      icon: Heart
    },
    {
      title: 'Building Resilience',
      description: 'Develop skills to bounce back from difficult situations.',
      link: 'https://www.apa.org/topics/resilience',
      icon: Shield
    },
    {
      title: 'Mindfulness & Meditation',
      description: 'Learn mindfulness techniques to improve mental well-being.',
      link: 'https://www.mindful.org/meditation/mindfulness-getting-started/',
      icon: Heart
    },
    {
      title: 'Support Groups',
      description: 'Find local and online support groups for various mental health challenges.',
      link: 'https://www.nami.org/Support-Education/Support-Groups',
      icon: Users
    }
  ];

  const selfHelpTools = [
    {
      title: 'Mood Tracker',
      description: 'Track your daily mood and identify patterns.',
      icon: Heart
    },
    {
      title: 'Breathing Exercises',
      description: 'Simple breathing techniques for immediate stress relief.',
      icon: Shield
    },
    {
      title: 'Gratitude Journal',
      description: 'Practice gratitude to improve mental well-being.',
      icon: BookOpen
    },
    {
      title: 'Crisis Safety Plan',
      description: 'Create a personalized safety plan for crisis situations.',
      icon: AlertTriangle
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">
            Crisis Resources & Support
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Immediate help and resources for mental health support. You're not alone.
          </p>
        </motion.div>

        {/* Emergency Contacts */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              Emergency Contacts
            </h2>
            <p className="text-lg text-white/80">
              If you're in immediate crisis, please contact these resources right away.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources?.emergency && Object.entries(resources.emergency).map(([key, contact], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="card text-center hover:transform hover:scale-105 transition-transform duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {contact.name}
                </h3>
                <div className="text-2xl font-bold text-red-600 mb-2">
                  {contact.phone || contact.text}
                </div>
                <p className="text-gray-600 text-sm">
                  {contact.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Mental Health Resources */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              Mental Health Resources
            </h2>
            <p className="text-lg text-white/80">
              Educational resources and information about mental health topics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mentalHealthResources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="card hover:transform hover:scale-105 transition-transform duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {resource.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {resource.description}
                  </p>
                  <a
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                  >
                    Learn More →
                  </a>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Self-Help Tools */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              Self-Help Tools
            </h2>
            <p className="text-lg text-white/80">
              Practical tools and techniques to support your mental well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {selfHelpTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="card text-center hover:transform hover:scale-105 transition-transform duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {tool.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {tool.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Additional Support Organizations */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              Additional Support Organizations
            </h2>
            <p className="text-lg text-white/80">
              Professional organizations providing mental health support and resources.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resources?.support && Object.entries(resources.support).map(([key, org], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="card hover:transform hover:scale-105 transition-transform duration-300"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-full flex items-center justify-center">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">
                      {org.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">
                      {org.description}
                    </p>
                    {org.phone && (
                      <p className="text-blue-600 font-medium">
                        {org.phone}
                      </p>
                    )}
                    {org.website && (
                      <a
                        href={org.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 text-sm"
                      >
                        Visit Website →
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Important Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-16 text-center"
        >
          <div className="card bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <AlertTriangle className="w-8 h-8 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-800">
                Important Notice
              </h3>
            </div>
            <p className="text-gray-700 mb-4">
              This platform is designed to provide immediate support and resources, but it is not a substitute for professional mental health care. 
              If you're experiencing a mental health crisis, please contact emergency services or a mental health professional immediately.
            </p>
            <p className="text-sm text-gray-600">
              💙 Remember, it's okay to ask for help. You're not alone.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Resources; 