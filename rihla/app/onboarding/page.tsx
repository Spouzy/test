'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { User, Building2, Sparkles, Heart } from 'lucide-react';

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState<'individual' | 'agency' | null>(null);
  const [experienceLevel, setExperienceLevel] = useState<'luxury' | 'accessible' | null>(null);
  const [interests, setInterests] = useState<string[]>([]);
  const router = useRouter();

  const themes = [
    { id: 'adventure', name: 'Adventure', icon: '🏔️' },
    { id: 'culture', name: 'Culture', icon: '🎨' },
    { id: 'gastronomy', name: 'Gastronomy', icon: '🍽️' },
    { id: 'wellness', name: 'Wellness', icon: '🧘' },
    { id: 'desert', name: 'Desert', icon: '🏜️' },
    { id: 'beach', name: 'Beach & Surf', icon: '🏄' },
    { id: 'crafts', name: 'Artisanal Crafts', icon: '🏺' },
    { id: 'nature', name: 'Nature', icon: '🌿' },
  ];

  const toggleInterest = (interest: string) => {
    setInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleComplete = () => {
    // Save preferences to local storage or user profile
    const preferences = {
      userType,
      experienceLevel,
      interests,
    };
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
    router.push('/search');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Step {step} of 3</span>
            <span className="text-sm font-medium text-gray-600">{Math.round((step / 3) * 100)}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 transition-all duration-500"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-moroccan shadow-moroccan-lg p-8 md:p-12">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">
                  Welcome to Rihla!
                </h1>
                <p className="text-xl text-gray-600">
                  Let's personalize your Moroccan adventure
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Who are you?
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <button
                    onClick={() => setUserType('individual')}
                    className={`p-6 rounded-moroccan border-2 transition-all ${
                      userType === 'individual'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <User className={`w-12 h-12 mb-4 ${
                      userType === 'individual' ? 'text-primary-600' : 'text-gray-400'
                    }`} />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Individual Traveler
                    </h3>
                    <p className="text-gray-600">
                      Solo, couple, family, or small group
                    </p>
                  </button>

                  <button
                    onClick={() => setUserType('agency')}
                    className={`p-6 rounded-moroccan border-2 transition-all ${
                      userType === 'agency'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <Building2 className={`w-12 h-12 mb-4 ${
                      userType === 'agency' ? 'text-primary-600' : 'text-gray-400'
                    }`} />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Agency / Tour Operator
                    </h3>
                    <p className="text-gray-600">
                      Professional travel agency or organizer
                    </p>
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  variant="primary"
                  size="lg"
                  disabled={!userType}
                  onClick={() => setStep(2)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">
                  What type of experience are you looking for?
                </h1>
                <p className="text-xl text-gray-600">
                  This helps us show you the most relevant options
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <button
                  onClick={() => setExperienceLevel('luxury')}
                  className={`p-6 rounded-moroccan border-2 transition-all ${
                    experienceLevel === 'luxury'
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <Sparkles className={`w-12 h-12 mb-4 ${
                    experienceLevel === 'luxury' ? 'text-primary-600' : 'text-gray-400'
                  }`} />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    High-End / Luxury
                  </h3>
                  <p className="text-gray-600">
                    Premium stays, exclusive experiences, personalized service
                  </p>
                  <div className="mt-4 text-sm text-gray-500">
                    Typical budget: 200-500€+ per day
                  </div>
                </button>

                <button
                  onClick={() => setExperienceLevel('accessible')}
                  className={`p-6 rounded-moroccan border-2 transition-all ${
                    experienceLevel === 'accessible'
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <Heart className={`w-12 h-12 mb-4 ${
                    experienceLevel === 'accessible' ? 'text-primary-600' : 'text-gray-400'
                  }`} />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Accessible / All Budgets
                  </h3>
                  <p className="text-gray-600">
                    Authentic experiences at various price points
                  </p>
                  <div className="mt-4 text-sm text-gray-500">
                    Typical budget: 30-150€ per day
                  </div>
                </button>
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setStep(1)}
                >
                  Back
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  disabled={!experienceLevel}
                  onClick={() => setStep(3)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">
                  What interests you most?
                </h1>
                <p className="text-xl text-gray-600">
                  Select all that apply
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {themes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => toggleInterest(theme.id)}
                    className={`p-4 rounded-moroccan border-2 transition-all text-center ${
                      interests.includes(theme.id)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="text-4xl mb-2">{theme.icon}</div>
                    <div className="text-sm font-medium text-gray-900">
                      {theme.name}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setStep(2)}
                >
                  Back
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  disabled={interests.length === 0}
                  onClick={handleComplete}
                >
                  Start Exploring
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Skip option */}
        <div className="text-center mt-6">
          <button
            onClick={() => router.push('/search')}
            className="text-gray-600 hover:text-gray-900 text-sm font-medium"
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
}
