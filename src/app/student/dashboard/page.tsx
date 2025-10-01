import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Learning</h1>
          <p className="text-gray-600 mt-2">Continue your learning journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900">Enrolled Courses</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">0</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900">Completed</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">0</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900">In Progress</h3>
            <p className="text-3xl font-bold text-yellow-600 mt-2">0</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900">Certificates</h3>
            <p className="text-3xl font-bold text-purple-600 mt-2">0</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Continue Learning</h3>
            <div className="text-center py-8 text-gray-500">
              <p>No courses in progress</p>
              <Button className="mt-4">Browse Courses</Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Recommended for You</h3>
            <div className="text-center py-8 text-gray-500">
              <p>No recommendations yet</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}