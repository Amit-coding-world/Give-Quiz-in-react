import React from 'react'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-6 py-10">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">
            Welcome to GiveQuiz
          </h1>
          <p className="text-gray-600 leading-relaxed">
            This is where your quiz components will go:
          </p>
          <ul className="list-disc list-inside mt-4 text-gray-700 space-y-2">
            <li>MCQ</li>
            <li>Matching</li>
            <li>Short Answer</li>
            <li>Long Answer</li>
            <li>True/False</li>
            <li>Fill in the Blanks</li>
            <li>Upload Image</li>
          </ul>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
