'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { VideoPlayer } from '@/components/ui/VideoPlayer';

// Mock data - in real app this would come from API
const mockCourse = {
  id: '1',
  title: 'Complete React Developer Course',
  instructor: 'John Doe',
  progress: 35,
  sections: [
    {
      id: '1',
      title: 'Getting Started with React',
      lessons: [
        {
          id: '1',
          title: 'Introduction to React',
          videoUrl: '/sample-video.mp4',
          duration: 1800, // 30 minutes
          completed: true,
        },
        {
          id: '2',
          title: 'Setting up Development Environment',
          videoUrl: '/sample-video.mp4',
          duration: 1200, // 20 minutes
          completed: true,
        },
        {
          id: '3',
          title: 'Your First React Component',
          videoUrl: '/sample-video.mp4',
          duration: 2400, // 40 minutes
          completed: false,
        },
      ],
    },
    {
      id: '2',
      title: 'React Fundamentals',
      lessons: [
        {
          id: '4',
          title: 'JSX and Rendering',
          videoUrl: '/sample-video.mp4',
          duration: 1800,
          completed: false,
        },
        {
          id: '5',
          title: 'Props and State',
          videoUrl: '/sample-video.mp4',
          duration: 2100,
          completed: false,
        },
        {
          id: '6',
          title: 'Event Handling',
          videoUrl: '/sample-video.mp4',
          duration: 1500,
          completed: false,
        },
      ],
    },
    {
      id: '3',
      title: 'Advanced Concepts',
      lessons: [
        {
          id: '7',
          title: 'Hooks Introduction',
          videoUrl: '/sample-video.mp4',
          duration: 2700,
          completed: false,
        },
        {
          id: '8',
          title: 'Custom Hooks',
          videoUrl: '/sample-video.mp4',
          duration: 2000,
          completed: false,
        },
      ],
    },
  ],
};

const formatDuration = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};

export default function CourseLearningInterface({ params }: { params: { courseId: string } }) {
  const [currentLesson, setCurrentLesson] = useState(mockCourse.sections[0].lessons[2]); // Start with first incomplete lesson
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLessonComplete = (lessonId: string) => {
    // In real app, this would update progress via API
    console.log('Marking lesson as complete:', lessonId);
  };

  const handleProgressUpdate = (progress: number) => {
    // In real app, this would save progress to backend
    console.log('Progress updated:', progress);
  };

  const totalLessons = mockCourse.sections.reduce((acc, section) => acc + section.lessons.length, 0);
  const completedLessons = mockCourse.sections.reduce((acc, section) =>
    acc + section.lessons.filter(lesson => lesson.completed).length, 0
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </Button>
              <div>
                <h1 className="text-lg font-semibold text-gray-900 truncate">{mockCourse.title}</h1>
                <p className="text-sm text-gray-600">by {mockCourse.instructor}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden sm:block">
                <ProgressBar
                  value={mockCourse.progress}
                  showLabel
                  label={`${completedLessons}/${totalLessons} lessons`}
                  className="w-32"
                />
              </div>
              <Button variant="outline" size="sm">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Resources
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed inset-y-0 left-0 z-20 w-80 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Course Content</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
              </div>
              <div className="mt-3">
                <ProgressBar value={mockCourse.progress} showLabel />
                <p className="text-sm text-gray-600 mt-1">
                  {completedLessons} of {totalLessons} lessons completed
                </p>
              </div>
            </div>

            {/* Curriculum */}
            <div className="flex-1 overflow-y-auto">
              {mockCourse.sections.map((section) => (
                <div key={section.id} className="border-b border-gray-100 last:border-b-0">
                  <div className="p-4 bg-gray-50 border-l-4 border-primary">
                    <h3 className="font-medium text-gray-900">{section.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {section.lessons.filter(l => l.completed).length} of {section.lessons.length} completed
                    </p>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {section.lessons.map((lesson) => (
                      <div
                        key={lesson.id}
                        className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                          currentLesson.id === lesson.id ? 'bg-blue-50 border-r-4 border-primary' : ''
                        }`}
                        onClick={() => setCurrentLesson(lesson)}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                            lesson.completed
                              ? 'bg-success text-white'
                              : currentLesson.id === lesson.id
                              ? 'bg-primary text-white'
                              : 'bg-gray-200 text-gray-600'
                          }`}>
                            {lesson.completed ? (
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              lesson.id === currentLesson.id ? (
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              ) : (
                                section.lessons.indexOf(lesson) + 1
                              )
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium truncate ${
                              lesson.completed ? 'text-gray-600' : 'text-gray-900'
                            }`}>
                              {lesson.title}
                            </p>
                            <p className="text-xs text-gray-500">{formatDuration(lesson.duration)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Video Player */}
          <div className="aspect-video bg-black">
            <VideoPlayer
              src={currentLesson.videoUrl}
              onProgress={handleProgressUpdate}
              onComplete={() => handleLessonComplete(currentLesson.id)}
              showControls
              showProgress
            />
          </div>

          {/* Lesson Content */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">{currentLesson.title}</CardTitle>
                      <Badge variant={currentLesson.completed ? 'success' : 'default'}>
                        {currentLesson.completed ? 'Completed' : 'In Progress'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="prose max-w-none">
                      <p className="text-gray-700 mb-4">
                        Welcome to this lesson! In this video, we'll cover the fundamental concepts
                        that will help you understand and work with React components effectively.
                      </p>

                      <h3 className="text-lg font-semibold mb-3">What you'll learn:</h3>
                      <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
                        <li>How to create and render React components</li>
                        <li>The difference between functional and class components</li>
                        <li>Best practices for component structure and organization</li>
                        <li>How to pass data between components using props</li>
                      </ul>

                      <h3 className="text-lg font-semibold mb-3">Resources:</h3>
                      <div className="space-y-2">
                        <Button variant="outline" size="sm" className="mr-2">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Download Slides
                        </Button>
                        <Button variant="outline" size="sm">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                          </svg>
                          View Code Examples
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Lesson Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button
                      className="w-full"
                      onClick={() => handleLessonComplete(currentLesson.id)}
                      disabled={currentLesson.completed}
                    >
                      {currentLesson.completed ? 'Lesson Completed' : 'Mark as Complete'}
                    </Button>

                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                        Share Lesson
                      </Button>

                      <Button variant="outline" size="sm" className="w-full">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Add to Notes
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Course Progress */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="text-lg">Course Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ProgressBar value={mockCourse.progress} showLabel />
                    <p className="text-sm text-gray-600 mt-2">
                      {mockCourse.progress}% complete
                    </p>
                    <p className="text-sm text-gray-600">
                      {completedLessons} of {totalLessons} lessons completed
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}