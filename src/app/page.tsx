import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">LearnHub</h1>
            </div>
             <div className="flex items-center space-x-4">
               <Button variant="ghost" size="sm" asChild>
                 <a href="/auth/signin">Login</a>
               </Button>
               <Button variant="primary" size="sm" asChild>
                 <a href="/auth/signup">Start Teaching</a>
               </Button>
             </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Create and Sell Online Courses
                </h1>
                <p className="text-xl text-blue-100 leading-relaxed">
                  Turn your expertise into income with our simple, beautiful platform designed for educators and creators.
                </p>
              </div>

               <div className="flex flex-col sm:flex-row gap-4">
                 <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-50" asChild>
                   <a href="/auth/signup">Start Teaching Today</a>
                 </Button>
                 <Button variant="ghost" size="lg" className="border-white text-white hover:bg-white hover:text-primary" asChild>
                   <a href="/courses">Browse Courses</a>
                 </Button>
               </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="aspect-video bg-white/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <p className="text-white font-medium">Course Demo Video</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">2-hour setup</h3>
              <p className="text-gray-600">Get your course published and ready to sell in just 2 hours</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎬</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Beautiful player</h3>
              <p className="text-gray-600">Professional video player with speed controls and progress tracking</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Instant payouts</h3>
              <p className="text-gray-600">Get paid automatically when students purchase your courses</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-xl text-gray-600">Three simple steps to start earning from your expertise</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white font-bold">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-4">Create</h3>
                <p className="text-gray-600">Upload your videos and build your course curriculum with our drag-and-drop interface</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white font-bold">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-4">Market</h3>
                <p className="text-gray-600">Share your course link on social media, email, or embed it on your website</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white font-bold">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-4">Earn</h3>
                <p className="text-gray-600">Students purchase your course and you get paid automatically through our platform</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Courses</h2>
            <p className="text-xl text-gray-600">Discover popular courses from our top instructors</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((course) => (
              <Card key={course} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Course Thumbnail</span>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 line-clamp-2">
                    {course === 1 && "Complete Web Development Bootcamp"}
                    {course === 2 && "React Advanced Patterns"}
                    {course === 3 && "UI/UX Design Fundamentals"}
                    {course === 4 && "Digital Marketing Mastery"}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {course === 1 && "John Doe"}
                    {course === 2 && "Jane Smith"}
                    {course === 3 && "Mike Johnson"}
                    {course === 4 && "Sarah Wilson"}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-400">⭐</span>
                      <span className="text-sm text-gray-600">
                        {course === 1 && "4.8 (23)"}
                        {course === 2 && "4.9 (12)"}
                        {course === 3 && "4.7 (8)"}
                        {course === 4 && "4.6 (15)"}
                      </span>
                    </div>
                    <span className="font-semibold text-primary">
                      {course === 1 && "$149"}
                      {course === 2 && "$99"}
                      {course === 3 && "$129"}
                      {course === 4 && "$89"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="primary" size="lg">
              View All Courses
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Ready to start teaching?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of educators who are already earning from their expertise
          </p>
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-50" asChild>
               <a href="/auth/signup">Get Started Now</a>
             </Button>
             <Button variant="ghost" size="lg" className="border-white text-white hover:bg-white hover:text-primary" asChild>
               <a href="/contact">Contact Sales</a>
             </Button>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">LearnHub</h3>
              <p className="text-gray-400">
                Empowering educators to share knowledge and earn from their expertise.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Browse Courses</a></li>
                <li><a href="#" className="hover:text-white">Start Teaching</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Community</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 LearnHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
