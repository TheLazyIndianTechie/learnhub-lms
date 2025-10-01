import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function CreatorDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Creator Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your courses and track performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900">Total Courses</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">0</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900">Total Students</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">0</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900">Revenue</h3>
            <p className="text-3xl font-bold text-yellow-600 mt-2">$0</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900">Completion Rate</h3>
            <p className="text-3xl font-bold text-purple-600 mt-2">0%</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Courses</h3>
            <div className="text-center py-8 text-gray-500">
              <p>No courses created yet</p>
              <Button className="mt-4">Create Your First Course</Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Enrollments</h3>
            <div className="text-center py-8 text-gray-500">
              <p>No enrollments yet</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}