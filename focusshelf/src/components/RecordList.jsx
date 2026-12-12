import RecordCard from './RecordCard'
import EmptyState from './EmptyState'

function RecordList({ records, onEdit, onDelete }) {
  if (records.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {records.map((record) => (
        <RecordCard
          key={record.id}
          record={record}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default RecordList