import { useState, useEffect } from 'react'
import { planAPI } from '../api'
import { Button } from '../components/common/Button'
import { Input } from '../components/common/FormElements'
import { Modal, ConfirmModal } from '../components/common/Modal'
import { Table, Pagination } from '../components/common/Table'
import { Card } from '../components/common'
import { Edit2, Trash2, Plus } from 'lucide-react'
import { formatCurrency } from '../utils/memberUtils'
import { toast } from 'react-toastify'

export const PlansPage = () => {
  const [plans, setPlans] = useState([])
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 })
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    validity: '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    fetchPlans()
  }, [pagination.page])

  const fetchPlans = async () => {
    try {
      setLoading(true)
      const response = await planAPI.getAll({ page: pagination.page, limit: pagination.limit })
      setPlans(response.data.data)
      setPagination((prev) => ({ ...prev, total: response.data.pagination.total }))
    } catch (error) {
      toast.error('Failed to fetch plans')
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name) newErrors.name = 'Name is required'
    if (!formData.price || formData.price < 0) newErrors.price = 'Valid price is required'
    if (!formData.validity || formData.validity < 1) newErrors.validity = 'Valid days is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async () => {
    if (!validateForm()) return

    try {
      const data = {
        name: formData.name,
        price: parseFloat(formData.price),
        validity: parseInt(formData.validity),
      }
      if (editingId) {
        await planAPI.update(editingId, data)
        toast.success('Plan updated successfully')
      } else {
        await planAPI.create(data)
        toast.success('Plan created successfully')
      }
      setShowModal(false)
      resetForm()
      fetchPlans()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed')
    }
  }

  const handleEdit = (plan) => {
    setFormData({
      name: plan.name,
      price: plan.price,
      validity: plan.validity,
    })
    setEditingId(plan._id)
    setShowModal(true)
  }

  const handleDelete = async () => {
    try {
      await planAPI.delete(editingId)
      toast.success('Plan deleted successfully')
      setShowDeleteModal(false)
      fetchPlans()
    } catch (error) {
      toast.error('Failed to delete plan')
    }
  }

  const resetForm = () => {
    setFormData({ name: '', price: '', validity: '' })
    setErrors({})
    setEditingId(null)
  }

  const columns = [
    { key: 'name', label: 'Plan Name', sortable: true },
    {
      key: 'price',
      label: 'Price',
      render: (value) => formatCurrency(value),
    },
    {
      key: 'validity',
      label: 'Validity (Days)',
    },
    {
      key: '_id',
      label: 'Actions',
      render: (value) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(plans.find((p) => p._id === value))}
            className="text-blue-600 hover:text-blue-800"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={() => {
              setEditingId(value)
              setShowDeleteModal(true)
            }}
            className="text-red-600 hover:text-red-800"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Membership Plans</h1>
        <Button
          variant="primary"
          onClick={() => {
            resetForm()
            setShowModal(true)
          }}
        >
          <Plus size={20} className="mr-2" />
          Add Plan
        </Button>
      </div>

      <Card>
        <Table columns={columns} data={plans} loading={loading} />
        {!loading && (
          <Pagination
            currentPage={pagination.page}
            totalPages={Math.ceil(pagination.total / pagination.limit)}
            totalItems={pagination.total}
            pageSize={pagination.limit}
            onPageChange={(page) => setPagination({ ...pagination, page })}
          />
        )}
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false)
          resetForm()
        }}
        title={editingId ? 'Edit Plan' : 'Add Plan'}
        onSubmit={handleSave}
      >
        <Input
          label="Plan Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          error={errors.name}
          placeholder="e.g., 3 Month Plan"
          required
        />
        <Input
          label="Price (₹)"
          type="number"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          error={errors.price}
          min="0"
          required
        />
        <Input
          label="Validity (Days)"
          type="number"
          value={formData.validity}
          onChange={(e) => setFormData({ ...formData, validity: e.target.value })}
          error={errors.validity}
          min="1"
          required
        />
      </Modal>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Plan"
        message="Are you sure you want to delete this plan?"
      />
    </div>
  )
}
