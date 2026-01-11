import React, { useState, useEffect } from 'react'
import { isValidDate } from '../utils/trainingUtils'

const TrainingForm = ({ onSubmit, editingTraining, onCancel }) => {
  const [formData, setFormData] = useState({
    date: '',
    distance: 0,
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingTraining) {
      setFormData({
        date: editingTraining.date,
        distance: editingTraining.distance,
      })
    } else {
      setFormData({ date: '', distance: 0 })
    }
  }, [editingTraining])

  const validateForm = () => {
    const newErrors = {}

    if (!formData.date.trim()) {
      newErrors.date = 'Дата обязательна'
    } else if (!isValidDate(formData.date)) {
      newErrors.date = 'Неверный формат даты. Используйте ДД.ММ.ГГГГ'
    }

    if (formData.distance <= 0) {
      newErrors.distance = 'Дистанция должна быть больше 0'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validateForm()) {
      onSubmit(formData)
      if (!editingTraining) {
        setFormData({ date: '', distance: 0 })
      }
      setErrors({})
    }
  }

  const handleCancel = () => {
    setFormData({ date: '', distance: 0 })
    setErrors({})
    onCancel()
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date">Дата (ДД.ММ.ГГГГ)</label>
          <input
            id="date"
            type="text"
            value={formData.date}
            onChange={(e) => handleChange('date', e.target.value)}
            placeholder="дд.мм.гггг"
            className={errors.date ? 'error' : ''}
            disabled={editingTraining}
          />
          {errors.date && <span className="error-message">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="distance">Пройдено км</label>
          <input
            id="distance"
            type="number"
            step="0.1"
            min="0"
            value={formData.distance || ''}
            onChange={(e) => handleChange('distance', parseFloat(e.target.value) || 0)}
            placeholder="0.0"
            className={errors.distance ? 'error' : ''}
          />
          {errors.distance && (
            <span className="error-message">{errors.distance}</span>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-btn">
          {editingTraining ? 'Сохранить' : 'OK'}
        </button>
        {editingTraining && (
          <button
            type="button"
            className="cancel-btn"
            onClick={handleCancel}
          >
            Отмена
          </button>
        )}
      </div>
      {editingTraining && (
        <p className="editing-info">
          Редактируете тренировку от {editingTraining.date}
        </p>
      )}
    </form>
  )
}

export default TrainingForm