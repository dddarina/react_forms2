import TrainingForm from './components/TrainingForm'
import TrainingList from './components/TrainingList'
import { useTrainings } from './hooks/useTrainings'
import './App.css'

const App = () => {
  const {
    trainings,
    editingTraining,
    totalDistance,
    addOrUpdateTraining,
    removeTraining,
    startEditing,
    cancelEditing,
  } = useTrainings([
    { id: '1', date: '20.07.2019', distance: 5.7 },
    { id: '2', date: '19.07.2019', distance: 14.2 },
    { id: '3', date: '18.07.2019', distance: 3.4 },
  ])

  return (
    <div className="container">
      <h1>Учет тренировок</h1>
      <p className="total-distance">
        Всего пройдено: <strong>{totalDistance.toFixed(1)} км</strong>
        {editingTraining && (
          <span className="editing-notice"> (Режим редактирования)</span>
        )}
      </p>
      
      <TrainingForm 
        onSubmit={addOrUpdateTraining} 
        editingTraining={editingTraining}
        onCancel={cancelEditing}
      />
      
      <div className="table-container">
        <TrainingList 
          trainings={trainings} 
          onDelete={removeTraining}
          onEdit={startEditing}
        />
      </div>
    </div>
  )
}

export default App