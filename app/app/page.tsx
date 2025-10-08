
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">SocialSuite</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Unified social media management platform that aggregates all your conversations, 
            comments, and reviews into a single powerful inbox.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button asChild size="lg">
              <Link href="/auth/signin">Sign In</Link>
            </Button>
            <Button variant="outline" asChild size="lg">
              <Link href="/auth/signup">Get Started</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3">Unified Inbox</h3>
              <p className="text-gray-600">
                Manage Facebook, Instagram, Google Reviews, and TikTok messages from one interface.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3">Smart Organization</h3>
              <p className="text-gray-600">
                Automatic categorization and filtering to help you prioritize important conversations.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3">Secure Storage</h3>
              <p className="text-gray-600">
                Your media files stored in your own Google Drive for complete data ownership.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
