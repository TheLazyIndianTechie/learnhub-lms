'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';

const steps = [
  { id: 'setup', title: 'Course Setup', description: 'Basic course information' },
  { id: 'content', title: 'Course Content', description: 'Curriculum and materials' },
  { id: 'pricing', title: 'Pricing & Settings', description: 'Price and course settings' },
  { id: 'publish', title: 'Publish Course', description: 'Review and publish' },
];

const categories = [
  { value: 'web-development', label: 'Web Development' },
  { value: 'backend-development', label: 'Backend Development' },
  { value: 'design', label: 'Design' },
  { value: 'data-science', label: 'Data Science' },
  { value: 'mobile-development', label: 'Mobile Development' },
  { value: 'other', label: 'Other' },
];

const levels = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

export default function CourseCreationWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Step 1: Setup
    title: '',
    subtitle: '',
    description: '',
    category: '',
    level: '',
    language: 'english',
    thumbnail: null as File | null,

    // Step 2: Content
    sections: [] as Array<{
      id: string;
      title: string;
      lessons: Array<{
        id: string;
        title: string;
        video: File | null;
        duration: number;
      }>;
    }>,

    // Step 3: Pricing
    price: '',
    currency: 'USD',
    requirements: [] as string[],
    targetAudience: [] as string[],

    // Step 4: Publish
    isPublished: false,
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const addSection = () => {
    const newSection = {
      id: Date.now().toString(),
      title: '',
      lessons: [],
    };
    updateFormData('sections', [...formData.sections, newSection]);
  };

  const addLesson = (sectionId: string) => {
    const newLesson = {
      id: Date.now().toString(),
      title: '',
      video: null,
      duration: 0,
    };

    const updatedSections = formData.sections.map(section =>
      section.id === sectionId
        ? { ...section, lessons: [...section.lessons, newLesson] }
        : section
    );
    updateFormData('sections', updatedSections);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Setup
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Title *
              </label>
              <Input
                placeholder="e.g., Complete React Developer Course"
                value={formData.title}
                onChange={(e) => updateFormData('title', e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Subtitle
              </label>
              <Input
                placeholder="A brief description of what students will learn"
                value={formData.subtitle}
                onChange={(e) => updateFormData('subtitle', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Description *
              </label>
              <Textarea
                placeholder="Detailed description of your course content and what students will achieve"
                value={formData.description}
                onChange={(e) => updateFormData('description', e.target.value)}
                rows={6}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <Select
                  options={categories}
                  value={formData.category}
                  onChange={(e) => updateFormData('category', e.target.value)}
                  placeholder="Select a category"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Level *
                </label>
                <Select
                  options={levels}
                  value={formData.level}
                  onChange={(e) => updateFormData('level', e.target.value)}
                  placeholder="Select difficulty level"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Thumbnail
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="text-gray-600 mb-2">Upload course thumbnail</p>
                <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                <Button variant="outline" size="sm" className="mt-4">
                  Choose File
                </Button>
              </div>
            </div>
          </div>
        );

      case 1: // Content
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Course Curriculum</h3>
              <Button onClick={addSection} size="sm">
                Add Section
              </Button>
            </div>

            {formData.sections.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <h4 className="text-lg font-medium text-gray-900 mb-2">No sections yet</h4>
                <p className="text-gray-600 mb-4">Add your first section to start building your course curriculum</p>
                <Button onClick={addSection}>Add First Section</Button>
              </div>
            ) : (
              <div className="space-y-4">
                {formData.sections.map((section, sectionIndex) => (
                  <Card key={section.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <Input
                          placeholder="Section title"
                          value={section.title}
                          onChange={(e) => {
                            const updatedSections = [...formData.sections];
                            updatedSections[sectionIndex].title = e.target.value;
                            updateFormData('sections', updatedSections);
                          }}
                          className="border-none p-0 h-auto text-lg font-medium focus:ring-0"
                        />
                        <Button variant="ghost" size="sm">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {section.lessons.map((lesson, lessonIndex) => (
                          <div key={lesson.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                              {lessonIndex + 1}
                            </div>
                            <Input
                              placeholder="Lesson title"
                              value={lesson.title}
                              onChange={(e) => {
                                const updatedSections = [...formData.sections];
                                updatedSections[sectionIndex].lessons[lessonIndex].title = e.target.value;
                                updateFormData('sections', updatedSections);
                              }}
                              className="flex-1"
                            />
                            <Button variant="outline" size="sm">
                              Upload Video
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => addLesson(section.id)}
                          className="w-full"
                        >
                          Add Lesson
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );

      case 2: // Pricing
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Price *
              </label>
              <div className="flex items-center space-x-2">
                <span className="text-gray-500">$</span>
                <Input
                  type="number"
                  placeholder="99"
                  value={formData.price}
                  onChange={(e) => updateFormData('price', e.target.value)}
                  className="flex-1"
                  min="0"
                  step="0.01"
                  required
                />
                <span className="text-gray-500">USD</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Set to 0 for free courses</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Requirements
              </label>
              <Textarea
                placeholder="What skills or knowledge do students need before taking this course? (one per line)"
                rows={4}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Audience
              </label>
              <Textarea
                placeholder="Who is this course for? (one per line)"
                rows={4}
              />
            </div>
          </div>
        );

      case 3: // Publish
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Publish!</h3>
              <p className="text-gray-600">Review your course details and publish when ready</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Course Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <strong>Title:</strong> {formData.title || 'Not set'}
                </div>
                <div>
                  <strong>Category:</strong> {categories.find(c => c.value === formData.category)?.label || 'Not set'}
                </div>
                <div>
                  <strong>Level:</strong> {levels.find(l => l.value === formData.level)?.label || 'Not set'}
                </div>
                <div>
                  <strong>Price:</strong> ${formData.price || '0'}
                </div>
                <div>
                  <strong>Sections:</strong> {formData.sections.length}
                </div>
                <div>
                  <strong>Total Lessons:</strong> {formData.sections.reduce((acc, section) => acc + section.lessons.length, 0)}
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="publish"
                checked={formData.isPublished}
                onChange={(e) => updateFormData('isPublished', e.target.checked)}
                className="rounded border-gray-300"
              />
              <label htmlFor="publish" className="text-sm text-gray-700">
                I agree to the terms and conditions and want to publish this course
              </label>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return formData.title && formData.description && formData.category && formData.level;
      case 1:
        return formData.sections.length > 0 && formData.sections.every(section =>
          section.title && section.lessons.length > 0 && section.lessons.every(lesson => lesson.title)
        );
      case 2:
        return formData.price !== '';
      case 3:
        return formData.isPublished;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Course</h1>
          <p className="text-gray-600">Follow the steps below to create and publish your course</p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  index <= currentStep ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-1 mx-2 ${
                    index < currentStep ? 'bg-primary' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <ProgressBar value={(currentStep + 1) / steps.length * 100} showLabel />
          <div className="flex justify-between mt-2">
            {steps.map((step, index) => (
              <div key={step.id} className="text-center flex-1">
                <div className={`text-sm font-medium ${
                  index <= currentStep ? 'text-primary' : 'text-gray-500'
                }`}>
                  {step.title}
                </div>
                <div className="text-xs text-gray-500">{step.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle>{steps[currentStep].title}</CardTitle>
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

          {currentStep === steps.length - 1 ? (
            <Button
              onClick={() => {
                // Handle course publication
                console.log('Publishing course:', formData);
              }}
              disabled={!canProceed()}
            >
              Publish Course
            </Button>
          ) : (
            <Button
              onClick={nextStep}
              disabled={!canProceed()}
            >
              Next Step
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}