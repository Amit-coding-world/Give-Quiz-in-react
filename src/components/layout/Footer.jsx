import React from 'react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white font-bold">
                Q
              </div>
              <span className="text-xl font-bold">Give<span className="text-red-500">Quiz</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Test your knowledge, challenge friends, and climb the leaderboard with our engaging quizzes across various topics.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b-2 border-red-600 inline-block pb-1">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-red-500 transition duration-300">Home</a></li>
              <li><a href="#" className="hover:text-red-500 transition duration-300">Popular Quizzes</a></li>
              <li><a href="#" className="hover:text-red-500 transition duration-300">New Arrivals</a></li>
              <li><a href="#" className="hover:text-red-500 transition duration-300">Featured Authors</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b-2 border-red-600 inline-block pb-1">Support</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-red-500 transition duration-300">Help Center</a></li>
              <li><a href="#" className="hover:text-red-500 transition duration-300">Terms of Service</a></li>
              <li><a href="#" className="hover:text-red-500 transition duration-300">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-red-500 transition duration-300">Contact Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b-2 border-red-600 inline-block pb-1">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for the latest quiz updates.</p>
            <div className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-gray-800 text-white px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red-600 border border-gray-700"
              />
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-medium transition duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center bg-gray-900">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} GiveQuiz. All rights reserved.
          </p>
          <div className="flex space-x-6 text-gray-500">
            {/* Social Icons Placeholders */}
            <a href="#" className="hover:text-white transition"><span className="sr-only">Facebook</span>FB</a>
            <a href="#" className="hover:text-white transition"><span className="sr-only">Twitter</span>TW</a>
            <a href="#" className="hover:text-white transition"><span className="sr-only">Instagram</span>IG</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
