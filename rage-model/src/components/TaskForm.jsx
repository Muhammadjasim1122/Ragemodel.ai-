import { useState } from 'react'
import Header from './Header'
import AIOutput from './AIOutput'

function TaskForm({ onSubmit, isLoading, aiOutput, error }) {
  const [taskDescription, setTaskDescription] = useState('')
  const [todayUpdate, setTodayUpdate] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      taskDescription,
      todayUpdate
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <Header />

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Task Description Input */}
            <div>
              <label htmlFor="taskDescription" className="block text-sm font-medium text-gray-700 mb-2">
                Task Description
              </label>
              <input
                type="text"
                id="taskDescription"
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                placeholder="Enter your task description..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>

            {/* Today's Update Textarea */}
            <div>
              <label htmlFor="todayUpdate" className="block text-sm font-medium text-gray-700 mb-2">
                Today's Update
              </label>
              <textarea
                id="todayUpdate"
                value={todayUpdate}
                onChange={(e) => setTodayUpdate(e.target.value)}
                placeholder="Enter today's update..."
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 disabled:bg-blue-400 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                'Submit'
              )}
            </button>
          </form>

          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm font-medium">Error: {error}</p>
            </div>
          )}
          <AIOutput output={aiOutput} />
        </div>
      </div>
    </div>
  )
}

export default TaskForm

