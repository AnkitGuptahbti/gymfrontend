export const getMemberStatus = (planStartDate, validity) => {
  if (!planStartDate || !validity) return 'unknown'

  const startDate = new Date(planStartDate)
  const expiryDate = new Date(startDate.getTime() + validity * 24 * 60 * 60 * 1000)
  const today = new Date()

  if (expiryDate < today) {
    return 'expired'
  }

  const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24))

  if (daysUntilExpiry <= 7) {
    return 'expiring'
  }

  return 'active'
}

export const getExpiryDate = (planStartDate, validity) => {
  if (!planStartDate || !validity) return null
  const startDate = new Date(planStartDate)
  const expiryDate = new Date(startDate.getTime() + validity * 24 * 60 * 60 * 1000)
  return expiryDate
}

export const getDaysUntilExpiry = (planStartDate, validity) => {
  const expiryDate = getExpiryDate(planStartDate, validity)
  if (!expiryDate) return null
  const today = new Date()
  const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24))
  return daysUntilExpiry
}

export const formatDate = (dateString) => {
  if (!dateString) return '-'
  return new Date(dateString).toLocaleDateString('en-IN')
}

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount)
}
