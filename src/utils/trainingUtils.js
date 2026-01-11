export const dateToTimestamp = (dateStr) => {
  const [day, month, year] = dateStr.split('.').map(Number)
  return new Date(year, month - 1, day).getTime()
}

export const isValidDate = (dateStr) => {
  const regex = /^\d{2}\.\d{2}\.\d{4}$/
  if (!regex.test(dateStr)) return false
  
  const [day, month, year] = dateStr.split('.').map(Number)
  
  const date = new Date(year, month - 1, day)
  
  return (
    date.getDate() === day &&
    date.getMonth() === month - 1 &&
    date.getFullYear() === year
  )
}

export const sortTrainingsByDate = (trainings) => {
  return [...trainings].sort((a, b) => 
    dateToTimestamp(b.date) - dateToTimestamp(a.date)
  )
}

export const findTrainingByDate = (trainings, date) => {
  return trainings.find(training => training.date === date)
}

export const findTrainingById = (trainings, id) => {
  return trainings.find(training => training.id === id)
}