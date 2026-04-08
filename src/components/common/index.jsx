import { Loader, AlertCircle, CheckCircle } from 'lucide-react'

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      {children}
    </div>
  )
}

export const Loading = () => {
  return (
    <div className="flex justify-center items-center p-8">
      <Loader className="animate-spin text-blue-600" size={32} />
    </div>
  )
}

export const Skeleton = ({ count = 1, height = 'h-4', className = '' }) => {
  return (
    <>
      {Array(count)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className={`bg-gray-300 rounded animate-pulse ${height} ${className} mb-2`}
          />
        ))}
    </>
  )
}

export const EmptyState = ({ icon: Icon = AlertCircle, message = 'No data found' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-gray-500">
      <Icon size={48} className="mb-4" />
      <p className="text-lg">{message}</p>
    </div>
  )
}

export const StatusBadge = ({ status }) => {
  const styles = {
    active: 'bg-green-100 text-green-800',
    expired: 'bg-red-100 text-red-800',
    expiring: 'bg-yellow-100 text-yellow-800',
  }

  const labels = {
    active: 'Active',
    expired: 'Expired',
    expiring: 'Expiring Soon',
  }

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || styles.active}`}>
      {labels[status] || 'Unknown'}
    </span>
  )
}

export const Alert = ({ variant = 'info', title, message, onClose }) => {
  const styles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  }

  const icons = {
    success: <CheckCircle size={20} />,
    error: <AlertCircle size={20} />,
    warning: <AlertCircle size={20} />,
    info: <AlertCircle size={20} />,
  }

  return (
    <div className={`border rounded-lg p-4 flex gap-4 ${styles[variant]}`}>
      <div className="flex-shrink-0">{icons[variant]}</div>
      <div className="flex-grow">
        {title && <h3 className="font-semibold mb-1">{title}</h3>}
        {message && <p className="text-sm">{message}</p>}
      </div>
      {onClose && (
        <button onClick={onClose} className="flex-shrink-0 opacity-70 hover:opacity-100">
          ×
        </button>
      )}
    </div>
  )
}
