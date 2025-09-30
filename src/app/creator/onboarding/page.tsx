'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';

const onboardingSteps = [
  { id: 'welcome', title: 'Welcome', description: 'Getting started' },
  { id: 'profile', title: 'Profile Setup', description: 'Tell us about yourself' },
  { id: 'expertise', title: 'Your Expertise', description: 'What you teach' },
  { id: 'goals', title: 'Teaching Goals', description: 'Your objectives' },
  { id: 'complete', title: 'All Set!', description: 'Ready to create' },
];

export default function CreatorOnboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Step 1: Profile
    firstName: '',
    lastName: '',
    bio: '',
    profilePicture: null as File | null,
    website: '',
    linkedin: '',
    twitter: '',

    // Step 2: Expertise
    subjects: [] as string[],
    experience: '',
    teachingStyle: '',
    certifications: [] as string[],

    // Step 3: Goals
    monthlyGoal: '',
    targetAudience: '',
    courseIdeas: [] as string[],
  });

  const updateFormData = (field: string, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const addSubject = (subject: string) => {
    if (!formData.subjects.includes(subject)) {
      updateFormData('subjects', [...formData.subjects, subject]);
    }
  };

  const removeSubject = (subject: string) => {
    updateFormData('subjects', formData.subjects.filter(s => s !== subject));
  };

  const addCertification = (certification: string) => {
    if (certification && !formData.certifications.includes(certification)) {
      updateFormData('certifications', [...formData.certifications, certification]);
    }
  };

  const removeCertification = (certification: string) => {
    updateFormData('certifications', formData.certifications.filter(c => c !== certification));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Welcome
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Our Creator Platform!</h2>
              <p className="text-lg text-gray-600 mb-6">
                We&apos;re excited to help you share your knowledge and build a successful online teaching career.
                Let&apos;s set up your profile and get you started.
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">What you&apos;ll accomplish:</h3>
              <ul className="text-left space-y-2 text-blue-800">
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  Create a professional creator profile
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  Define your teaching expertise
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  Set your teaching goals
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  Access course creation tools
                </li>
              </ul>
            </div>
          </div>
        );

      case 1: // Profile Setup
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Let&apos;s create your creator profile</h3>
              <p className="text-gray-600">This information will be visible to students and helps build trust</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="First Name"
                placeholder="John"
                value={formData.firstName}
                onChange={(e) => updateFormData('firstName', e.target.value)}
                required
              />
              <Input
                label="Last Name"
                placeholder="Doe"
                value={formData.lastName}
                onChange={(e) => updateFormData('lastName', e.target.value)}
                required
              />
            </div>

            <Textarea
              label="Bio"
              placeholder="Tell students about yourself, your background, and what makes you passionate about teaching..."
              value={formData.bio}
              onChange={(e) => updateFormData('bio', e.target.value)}
              rows={4}
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Picture
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <p className="text-gray-600 mb-2">Upload a professional photo</p>
                <p className="text-sm text-gray-500">JPG, PNG up to 5MB</p>
                <Button variant="outline" size="sm" className="mt-4">
                  Choose Photo
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <Input
                label="Website (optional)"
                placeholder="https://yourwebsite.com"
                value={formData.website}
                onChange={(e) => updateFormData('website', e.target.value)}
                type="url"
              />
              <Input
                label="LinkedIn Profile (optional)"
                placeholder="https://linkedin.com/in/yourprofile"
                value={formData.linkedin}
                onChange={(e) => updateFormData('linkedin', e.target.value)}
                type="url"
              />
              <Input
                label="Twitter Handle (optional)"
                placeholder="@yourhandle"
                value={formData.twitter}
                onChange={(e) => updateFormData('twitter', e.target.value)}
              />
            </div>
          </div>
        );

      case 2: // Expertise
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">What are you an expert in?</h3>
              <p className="text-gray-600">Help us match you with the right students</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subjects you teach
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.subjects.map(subject => (
                  <Badge key={subject} variant="primary" className="cursor-pointer" onClick={() => removeSubject(subject)}>
                    {subject} ×
                  </Badge>
                ))}
              </div>
              <div className="flex space-x-2">
                <Input
                  placeholder="Add a subject (e.g., React, Python, Design)"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const input = e.target as HTMLInputElement;
                      if (input.value.trim()) {
                        addSubject(input.value.trim());
                        input.value = '';
                      }
                    }
                  }}
                />
                <Button
                  variant="outline"
                  onClick={() => {
                    const input = document.querySelector('input[placeholder*="Add a subject"]') as HTMLInputElement;
                    if (input?.value.trim()) {
                      addSubject(input.value.trim());
                      input.value = '';
                    }
                  }}
                >
                  Add
                </Button>
              </div>
            </div>

            <Textarea
              label="Teaching Experience"
              placeholder="Describe your teaching experience, background, and qualifications..."
              value={formData.experience}
              onChange={(e) => updateFormData('experience', e.target.value)}
              rows={4}
              required
            />

            <Textarea
              label="Teaching Style & Approach"
              placeholder="How do you like to teach? What makes your courses unique?"
              value={formData.teachingStyle}
              onChange={(e) => updateFormData('teachingStyle', e.target.value)}
              rows={4}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Certifications & Credentials
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.certifications.map(cert => (
                  <Badge key={cert} variant="outline" className="cursor-pointer" onClick={() => removeCertification(cert)}>
                    {cert} ×
                  </Badge>
                ))}
              </div>
              <div className="flex space-x-2">
                <Input
                  placeholder="Add certification (e.g., AWS Certified, PMP)"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const input = e.target as HTMLInputElement;
                      if (input.value.trim()) {
                        addCertification(input.value.trim());
                        input.value = '';
                      }
                    }
                  }}
                />
                <Button
                  variant="outline"
                  onClick={() => {
                    const input = document.querySelector('input[placeholder*="Add certification"]') as HTMLInputElement;
                    if (input?.value.trim()) {
                      addCertification(input.value.trim());
                      input.value = '';
                    }
                  }}
                >
                  Add
                </Button>
              </div>
            </div>
          </div>
        );

      case 3: // Goals
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">What&apos;s your teaching vision?</h3>
              <p className="text-gray-600">Set your goals and start planning your courses</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Monthly Income Goal
              </label>
              <div className="flex items-center space-x-2">
                <span className="text-gray-500">$</span>
                <Input
                  type="number"
                  placeholder="2000"
                  value={formData.monthlyGoal}
                  onChange={(e) => updateFormData('monthlyGoal', e.target.value)}
                  className="flex-1"
                  min="0"
                />
                <span className="text-gray-500">USD</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">How much do you want to earn monthly from teaching?</p>
            </div>

            <Textarea
              label="Target Audience"
              placeholder="Who do you want to teach? (e.g., beginners in tech, working professionals, entrepreneurs)"
              value={formData.targetAudience}
              onChange={(e) => updateFormData('targetAudience', e.target.value)}
              rows={3}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Ideas
              </label>
              <Textarea
                placeholder="What courses are you planning to create? List your top 3-5 course ideas..."
                value={formData.courseIdeas.join('\n')}
                onChange={(e) => updateFormData('courseIdeas', e.target.value.split('\n').filter(Boolean))}
                rows={5}
              />
              <p className="text-sm text-gray-600 mt-1">One course idea per line</p>
            </div>
          </div>
        );

      case 4: // Complete
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">You&apos;re all set!</h2>
              <p className="text-lg text-gray-600 mb-6">
                Your creator profile is ready. Now you can start creating amazing courses
                and sharing your knowledge with students worldwide.
              </p>
            </div>

            <Card className="text-left">
              <CardHeader>
                <CardTitle>Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium mr-3 mt-0.5">
                      1
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Create your first course</p>
                      <p className="text-sm text-gray-600">Use our course creation wizard to build your first course</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium mr-3 mt-0.5">
                      2
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Set up payments</p>
                      <p className="text-sm text-gray-600">Connect Stripe to start receiving payments from students</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium mr-3 mt-0.5">
                      3
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Publish and promote</p>
                      <p className="text-sm text-gray-600">Share your course with your audience and start teaching</p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return true; // Welcome step always allows proceeding
      case 1:
        return formData.firstName && formData.lastName && formData.bio;
      case 2:
        return formData.subjects.length > 0 && formData.experience;
      case 3:
        return formData.monthlyGoal && formData.targetAudience;
      case 4:
        return true; // Complete step
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="mb-8">
          <ProgressBar value={(currentStep + 1) / onboardingSteps.length * 100} showLabel />
          <div className="flex justify-between mt-4">
            {onboardingSteps.map((step, index) => (
              <div key={step.id} className="text-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mx-auto mb-2 ${
                  index <= currentStep ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {index + 1}
                </div>
                <div className={`text-sm font-medium ${
                  index <= currentStep ? 'text-primary' : 'text-gray-500'
                }`}>
                  {step.title}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">{onboardingSteps[currentStep].title}</CardTitle>
          </CardHeader>
          <CardContent>
            {renderStepContent()}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
          >
            Previous
          </Button>

          {currentStep === onboardingSteps.length - 1 ? (
            <Button onClick={() => {
              // Handle completion
              console.log('Onboarding completed:', formData);
              // Redirect to dashboard
            }}>
              Go to Dashboard
            </Button>
          ) : (
            <Button
              onClick={nextStep}
              disabled={!canProceed()}
            >
              Next
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}