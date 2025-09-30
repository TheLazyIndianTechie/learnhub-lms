'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';

// Mock data - in real app this would come from API
const mockCourses = [
  {
    id: '1',
    title: 'Complete React Developer Course',
    description: 'Learn React from scratch and build real-world applications',
    instructor: 'John Doe',
    price: 99,
    rating: 4.8,
    students: 1250,
    duration: '12 hours',
    level: 'Beginner',
    category: 'Web Development',
    thumbnail: '/course-placeholder.jpg',
    tags: ['React', 'JavaScript', 'Frontend'],
  },
  {
    id: '2',
    title: 'Advanced Node.js Backend Development',
    description: 'Master server-side JavaScript with Node.js and Express',
    instructor: 'Jane Smith',
    price: 149,
    rating: 4.9,
    students: 890,
    duration: '16 hours',
    level: 'Advanced',
    category: 'Backend Development',
    thumbnail: '/course-placeholder.jpg',
    tags: ['Node.js', 'Express', 'MongoDB'],
  },
  {
    id: '3',
    title: 'UI/UX Design Fundamentals',
    description: 'Learn the principles of user interface and user experience design',
    instructor: 'Mike Johnson',
    price: 79,
    rating: 4.7,
    students: 2100,
    duration: '8 hours',
    level: 'Beginner',
    category: 'Design',
    thumbnail: '/course-placeholder.jpg',
    tags: ['UI/UX', 'Figma', 'Design'],
  },
  {
    id: '4',
    title: 'Python Data Science Bootcamp',
    description: 'Complete guide to data analysis and machine learning with Python',
    instructor: 'Sarah Wilson',
    price: 199,
    rating: 4.6,
    students: 750,
    duration: '20 hours',
    level: 'Intermediate',
    category: 'Data Science',
    thumbnail: '/course-placeholder.jpg',
    tags: ['Python', 'Pandas', 'Machine Learning'],
  },
];

const categories = [
  { value: '', label: 'All Categories' },
  { value: 'Web Development', label: 'Web Development' },
  { value: 'Backend Development', label: 'Backend Development' },
  { value: 'Design', label: 'Design' },
  { value: 'Data Science', label: 'Data Science' },
];

const levels = [
  { value: '', label: 'All Levels' },
  { value: 'Beginner', label: 'Beginner' },
  { value: 'Intermediate', label: 'Intermediate' },
  { value: 'Advanced', label: 'Advanced' },
];

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
];

export default function CourseCatalog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const filteredAndSortedCourses = useMemo(() => {
    const filtered = mockCourses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || course.category === selectedCategory;
      const matchesLevel = !selectedLevel || course.level === selectedLevel;

      return matchesSearch && matchesCategory && matchesLevel;
    });

    // Sort courses
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'popular':
          return b.students - a.students;
        case 'newest':
        default:
          return 0; // Mock data doesn't have dates, so keep original order
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, selectedLevel, sortBy]);

  const CourseCard = ({ course }: { course: typeof mockCourses[0] }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="aspect-video bg-gray-200 relative">
        {/* Placeholder for course thumbnail */}
        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
          <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
          </svg>
        </div>
        <Badge className="absolute top-2 left-2" variant="primary">
          {course.level}
        </Badge>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{course.title}</h3>
        <p className="text-sm text-gray-600 mb-2">by {course.instructor}</p>
        <p className="text-sm text-gray-700 mb-3 line-clamp-2">{course.description}</p>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span className="text-sm font-medium">{course.rating}</span>
            <span className="text-sm text-gray-500">({course.students} students)</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {course.tags.slice(0, 3).map(tag => (
            <Badge key={tag} variant="outline" size="sm">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>{course.duration}</span>
          <span>{course.category}</span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="text-2xl font-bold text-primary">
          ${course.price}
        </div>
        <Button size="sm">
          Enroll Now
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Discover Your Next Course
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Learn from expert instructors and advance your career
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Input
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                leftIcon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                }
              />

              <Select
                options={categories}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                placeholder="Category"
              />

              <Select
                options={levels}
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                placeholder="Level"
              />

              <Select
                options={sortOptions}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Course Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Showing {filteredAndSortedCourses.length} courses
          </p>
        </div>

        {filteredAndSortedCourses.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.203-2.47M12 7v14" />
            </svg>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}