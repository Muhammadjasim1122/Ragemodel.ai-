import { useState } from 'react'
import TaskForm from './components/TaskForm'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function App() {
  const [aiOutput, setAiOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (formData) => {
    setIsLoading(true)
    setError(null)
    setAiOutput('')
    
    try {
      const response = await fetch(`${API_URL}/api/analyze-update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          task_description: formData.taskDescription,
          todays_update: formData.todayUpdate,
          previous_updates: formData.previousUpdates || [],
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze update')
      }

      if (data.success && data.data) {
        // Handle structured JSON response
        const analysis = data.data.analysis;
        if (typeof analysis === 'object' && analysis !== null) {
          setAiOutput(analysis);
        } else {
          // Fallback for text response
          setAiOutput({ analysis: analysis });
        }
      } else {
        throw new Error('Invalid response from server')
      }
    } catch (err) {
      setError(err.message || 'An error occurred while analyzing the update')
      setAiOutput('')
      console.error('Error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <TaskForm 
      onSubmit={handleSubmit} 
      isLoading={isLoading} 
      aiOutput={aiOutput}
      error={error}
    />
  )
}

export default App
