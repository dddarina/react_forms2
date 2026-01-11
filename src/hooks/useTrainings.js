import { useState, useCallback, useMemo } from 'react'
import { sortTrainingsByDate, findTrainingByDate } from '../utils/trainingUtils'

export const useTrainings = (initialTrainings = []) => {
  const [trainings, setTrainings] = useState(
    sortTrainingsByDate(initialTrainings)
  )
  const [editingTraining, setEditingTraining] = useState(null)

  const sortedTrainings = useMemo(() => 
    sortTrainingsByDate(trainings), 
    [trainings]
  )

  const addOrUpdateTraining = useCallback((formData) => {
    setTrainings(prev => {
      if (editingTraining) {
        const withoutOld = prev.filter(t => t.id !== editingTraining.id)
        const existingTraining = findTrainingByDate(withoutOld, formData.date)
        
        if (existingTraining) {
          return sortTrainingsByDate(
            withoutOld.map(training =>
              training.date === formData.date
                ? { 
                    ...training, 
                    distance: training.distance + formData.distance 
                  }
                : training
            )
          )
        }
        
        const updatedTraining = {
          ...formData,
          id: editingTraining.id,
        }
        return sortTrainingsByDate([...withoutOld, updatedTraining])
      }
      
      const existingTraining = findTrainingByDate(prev, formData.date)
      
      if (existingTraining) {
        return sortTrainingsByDate(
          prev.map(training =>
            training.date === formData.date
              ? { 
                  ...training, 
                  distance: training.distance + formData.distance 
                }
              : training
          )
        )
      }
      
      const newTraining = {
        ...formData,
        id: Date.now().toString(),
      }
      
      return sortTrainingsByDate([...prev, newTraining])
    })
    
    setEditingTraining(null)
  }, [editingTraining])

  const removeTraining = useCallback((id) => {
    setTrainings(prev => prev.filter(training => training.id !== id))
    
    if (editingTraining && editingTraining.id === id) {
      setEditingTraining(null)
    }
  }, [editingTraining])

  const startEditing = useCallback((training) => {
    setEditingTraining(training)
  }, [])

  const cancelEditing = useCallback(() => {
    setEditingTraining(null)
  }, [])

  const clearTrainings = useCallback(() => {
    setTrainings([])
    setEditingTraining(null)
  }, [])

  const totalDistance = useMemo(() => 
    trainings.reduce((total, training) => total + training.distance, 0),
    [trainings]
  )

  return {
    trainings: sortedTrainings,
    editingTraining,
    totalDistance,
    addOrUpdateTraining,
    removeTraining,
    startEditing,
    cancelEditing,
    clearTrainings,
  }
}