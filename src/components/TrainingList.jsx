const TrainingList = ({ trainings, onDelete, onEdit }) => {
  if (trainings.length === 0) {
    return (
      <div className="data-table">
        <div className="table-header">
          <div className="col-date">Дата</div>
          <div className="col-distance">Пройдено км</div>
          <div className="col-actions">Действия</div>
        </div>
        <div className="empty-state">
          Нет данных о тренировках
        </div>
      </div>
    )
  }

  return (
    <div className="data-table">
      <div className="table-header">
        <div className="col-date">Дата</div>
        <div className="col-distance">Пройдено км</div>
        <div className="col-actions">Действия</div>
      </div>
      
      <div className="table-body">
        {trainings.map((training) => (
          <div key={training.id} className="table-row">
            <div className="col-date">{training.date}</div>
            <div className="col-distance">{training.distance.toFixed(1)}</div>
            <div className="col-actions">
              <button
                className="action-btn edit-btn"
                onClick={() => onEdit(training)}
                title="Редактировать"
                aria-label={`Редактировать тренировку от ${training.date}`}
              >
                ✎
              </button>
              <button
                className="action-btn delete-btn"
                onClick={() => onDelete(training.id)}
                title="Удалить"
                aria-label={`Удалить тренировку от ${training.date}`}
              >
                ✘
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrainingList