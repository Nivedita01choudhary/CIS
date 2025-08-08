import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useChat } from '../contexts/ChatContext';
import { Shield, Plus, Trash2, Save, AlertTriangle, Heart, Users, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const SafetyPlan = () => {
  const { user } = useAuth();
  const { createSafetyPlan } = useChat();
  const [plan, setPlan] = useState({
    triggers: [''],
    copingStrategies: [''],
    supportContacts: [''],
    emergencyContacts: [''],
    reasonsToLive: [''],
    warningSigns: [''],
    distractions: [''],
    professionalHelp: ''
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (section, index, value) => {
    setPlan(prev => ({
      ...prev,
      [section]: prev[section].map((item, i) => i === index ? value : item)
    }));
  };

  const addItem = (section) => {
    setPlan(prev => ({
      ...prev,
      [section]: [...prev[section], '']
    }));
  };

  const removeItem = (section, index) => {
    setPlan(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // Filter out empty items
      const cleanPlan = Object.keys(plan).reduce((acc, key) => {
        if (Array.isArray(plan[key])) {
          acc[key] = plan[key].filter(item => item.trim() !== '');
        } else {
          acc[key] = plan[key];
        }
        return acc;
      }, {});

      await createSafetyPlan(cleanPlan);
      toast.success('Safety plan saved successfully!');
    } catch (error) {
      toast.error('Failed to save safety plan');
    } finally {
      setLoading(false);
    }
  };

  const sections = [
    {
      title: 'Warning Signs',
      description: 'What are the early warning signs that you're starting to feel worse?',
      icon: AlertTriangle,
      key: 'warningSigns',
      color: 'from-red-500 to-pink-600'
    },
    {
      title: 'Triggers',
      description: 'What situations, thoughts, or feelings might trigger a crisis?',
      icon: AlertTriangle,
      key: 'triggers',
      color: 'from-orange-500 to-red-600'
    },
    {
      title: 'Coping Strategies',
      description: 'What healthy coping strategies help you feel better?',
      icon: Heart,
      key: 'copingStrategies',
      color: 'from-green-500 to-teal-600'
    },
    {
      title: 'Distractions',
      description: 'What activities can help distract you from negative thoughts?',
      icon: Shield,
      key: 'distractions',
      color: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Reasons to Live',
      description: 'What are your reasons for living? What makes life worth living?',
      icon: Heart,
      key: 'reasonsToLive',
      color: 'from-pink-500 to-rose-600'
    },
    {
      title: 'Support Contacts',
      description: 'Who can you reach out to for support? (Friends, family, etc.)',
      icon: Users,
      key: 'supportContacts',
      color: 'from-indigo-500 to-blue-600'
    },
    {
      title: 'Emergency Contacts',
      description: 'Professional contacts for crisis situations',
      icon: Phone,
      key: 'emergencyContacts',
      color: 'from-red-600 to-orange-600'
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">
            Safety Plan
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Create a personalized safety plan to help you during difficult times. 
            This plan will guide you through crisis situations and remind you of your support network.
          </p>
        </motion.div>

        {/* Safety Plan Sections */}
        <div className="space-y-8">
          {sections.map((section, sectionIndex) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
                className="card"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`w-10 h-10 bg-gradient-to-r ${section.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {section.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {section.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {plan[section.key].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => handleInputChange(section.key, index, e.target.value)}
                        placeholder={`Enter ${section.title.toLowerCase()}...`}
                        className="flex-1 form-input"
                      />
                      {plan[section.key].length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItem(section.key, index)}
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={() => addItem(section.key)}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add {section.title.slice(0, -1)}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}

          {/* Professional Help Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="card"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  Professional Help
                </h3>
                <p className="text-gray-600 text-sm">
                  Information about your mental health professionals and treatment plan
                </p>
              </div>
            </div>

            <textarea
              value={plan.professionalHelp}
              onChange={(e) => setPlan(prev => ({ ...prev, professionalHelp: e.target.value }))}
              placeholder="Enter information about your mental health professionals, medications, treatment plan, etc..."
              className="form-input form-textarea"
              rows="4"
            />
          </motion.div>
        </div>

        {/* Save Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-12 text-center"
        >
          <button
            onClick={handleSave}
            disabled={loading}
            className="btn btn-primary px-8 py-4 text-lg"
          >
            {loading ? (
              <div className="flex items-center">
                <div className="loading-spinner mr-2"></div>
                Saving...
              </div>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Save Safety Plan
              </>
            )}
          </button>
        </motion.div>

        {/* Important Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-12"
        >
          <div className="card bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-800">
                How to Use Your Safety Plan
              </h3>
            </div>
            <div className="space-y-3 text-gray-700">
              <p>
                • <strong>Keep it accessible:</strong> Save this plan somewhere you can easily find it during a crisis.
              </p>
              <p>
                • <strong>Share with trusted people:</strong> Consider sharing your plan with close friends or family members.
              </p>
              <p>
                • <strong>Review regularly:</strong> Update your plan as your situation and needs change.
              </p>
              <p>
                • <strong>Use it early:</strong> Don't wait until you're in crisis - use your plan when you first notice warning signs.
              </p>
              <p>
                • <strong>Seek professional help:</strong> This plan is a tool, not a substitute for professional mental health care.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Emergency Reminder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-8"
        >
          <div className="card bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <h3 className="text-lg font-semibold text-gray-800">
                Emergency Contacts
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-red-600 mb-1">988</div>
                <div className="text-sm text-gray-600">National Suicide Prevention Lifeline</div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-lg font-bold text-red-600 mb-1">HOME to 741741</div>
                <div className="text-sm text-gray-600">Crisis Text Line</div>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="text-2xl font-bold text-red-600 mb-1">911</div>
                <div className="text-sm text-gray-600">Emergency Services</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SafetyPlan; 