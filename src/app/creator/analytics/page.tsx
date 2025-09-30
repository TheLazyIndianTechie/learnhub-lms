'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';

// Mock data - in real app this would come from API
const mockAnalytics = {
  overview: {
    totalRevenue: 15420,
    totalStudents: 1247,
    totalCourses: 8,
    averageRating: 4.7,
    completionRate: 78,
  },
  revenue: {
    monthly: [
      { month: 'Jan', revenue: 1200 },
      { month: 'Feb', revenue: 1800 },
      { month: 'Mar', revenue: 2200 },
      { month: 'Apr', revenue: 2800 },
      { month: 'May', revenue: 3200 },
      { month: 'Jun', revenue: 4200 },
    ],
    byCourse: [
      { course: 'React Masterclass', revenue: 5200, percentage: 34 },
      { course: 'Node.js Backend', revenue: 3800, percentage: 25 },
      { course: 'UI/UX Design', revenue: 2900, percentage: 19 },
      { course: 'Python Data Science', revenue: 2100, percentage: 14 },
      { course: 'AWS Cloud', revenue: 1420, percentage: 9 },
    ],
  },
  students: {
    enrollments: [
      { month: 'Jan', count: 45 },
      { month: 'Feb', count: 67 },
      { month: 'Mar', count: 89 },
      { month: 'Apr', count: 123 },
      { month: 'May', count: 156 },
      { month: 'Jun', count: 201 },
    ],
    demographics: {
      countries: [
        { country: 'United States', count: 423, percentage: 34 },
        { country: 'India', count: 312, percentage: 25 },
        { country: 'United Kingdom', count: 198, percentage: 16 },
        { country: 'Canada', count: 156, percentage: 13 },
        { country: 'Germany', count: 98, percentage: 8 },
        { country: 'Others', count: 60, percentage: 5 },
      ],
      experience: [
        { level: 'Beginner', count: 456, percentage: 37 },
        { level: 'Intermediate', count: 523, percentage: 42 },
        { level: 'Advanced', count: 268, percentage: 21 },
      ],
    },
  },
  courses: [
    {
      id: '1',
      title: 'React Masterclass',
      enrollments: 234,
      revenue: 5200,
      rating: 4.8,
      completionRate: 85,
      status: 'published',
    },
    {
      id: '2',
      title: 'Node.js Backend Development',
      enrollments: 189,
      revenue: 3800,
      rating: 4.6,
      completionRate: 78,
      status: 'published',
    },
    {
      id: '3',
      title: 'UI/UX Design Fundamentals',
      enrollments: 156,
      revenue: 2900,
      rating: 4.9,
      completionRate: 82,
      status: 'published',
    },
    {
      id: '4',
      title: 'Python Data Science Bootcamp',
      enrollments: 134,
      revenue: 2100,
      rating: 4.5,
      completionRate: 75,
      status: 'published',
    },
  ],
};

const timeRanges = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: '1y', label: 'Last year' },
];

export default function CreatorAnalytics() {
  const [timeRange, setTimeRange] = useState('30d');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const StatCard = ({ title, value, change, changeType }: {
    title: string;
    value: string;
    change?: string;
    changeType?: 'positive' | 'negative' | 'neutral';
  }) => (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {change && (
              <p className={`text-sm ${
                changeType === 'positive' ? 'text-green-600' :
                changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
              }`}>
                {change}
              </p>
            )}
          </div>
          <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600 mt-2">Track your course performance and student engagement</p>
          </div>
          <Select
            options={timeRanges}
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="w-40"
          />
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Revenue"
            value={formatCurrency(mockAnalytics.overview.totalRevenue)}
            change="+12.5% from last month"
            changeType="positive"
          />
          <StatCard
            title="Total Students"
            value={formatNumber(mockAnalytics.overview.totalStudents)}
            change="+8.2% from last month"
            changeType="positive"
          />
          <StatCard
            title="Published Courses"
            value={mockAnalytics.overview.totalCourses.toString()}
            change="+2 new courses"
            changeType="positive"
          />
          <StatCard
            title="Avg. Rating"
            value={mockAnalytics.overview.averageRating.toString()}
            change="+0.1 from last month"
            changeType="positive"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between space-x-2">
                {mockAnalytics.revenue.monthly.map((data, index) => (
                  <div key={data.month} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full bg-primary rounded-t"
                      style={{ height: `${(data.revenue / 5000) * 100}%` }}
                    />
                    <span className="text-xs text-gray-600 mt-2">{data.month}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600">Monthly revenue trend</p>
              </div>
            </CardContent>
          </Card>

          {/* Revenue by Course */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue by Course</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAnalytics.revenue.byCourse.map((course, index) => (
                  <div key={course.course} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 truncate">{course.course}</p>
                      <ProgressBar value={course.percentage} className="mt-1" />
                    </div>
                    <div className="ml-4 text-right">
                      <p className="text-sm font-medium text-gray-900">{formatCurrency(course.revenue)}</p>
                      <p className="text-xs text-gray-600">{course.percentage}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Student Demographics */}
          <Card>
            <CardHeader>
              <CardTitle>Student Locations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockAnalytics.students.demographics.countries.map((country) => (
                  <div key={country.country} className="flex items-center justify-between">
                    <span className="text-sm text-gray-900">{country.country}</span>
                    <div className="flex items-center space-x-2">
                      <ProgressBar value={country.percentage} className="w-20" />
                      <span className="text-sm text-gray-600 w-12 text-right">{country.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Experience Levels */}
          <Card>
            <CardHeader>
              <CardTitle>Student Experience Levels</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAnalytics.students.demographics.experience.map((level) => (
                  <div key={level.level} className="text-center">
                    <div className="relative w-32 h-32 mx-auto mb-2">
                      <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="2"
                        />
                        <path
                          d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="2"
                          strokeDasharray={`${level.percentage}, 100`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-semibold text-gray-900">{level.percentage}%</span>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{level.level}</p>
                    <p className="text-xs text-gray-600">{level.count} students</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Course Performance Table */}
        <Card>
          <CardHeader>
            <CardTitle>Course Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Course</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-900">Enrollments</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-900">Revenue</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-900">Rating</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-900">Completion</th>
                    <th className="text-center py-3 px-4 font-medium text-gray-900">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockAnalytics.courses.map((course) => (
                    <tr key={course.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-gray-900">{course.title}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="font-medium text-gray-900">{course.enrollments}</span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="font-medium text-gray-900">{formatCurrency(course.revenue)}</span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center">
                          <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                          <span className="font-medium text-gray-900">{course.rating}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="font-medium text-gray-900">{course.completionRate}%</span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <Badge variant={course.status === 'published' ? 'success' : 'secondary'}>
                          {course.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}