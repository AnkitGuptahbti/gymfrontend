import { useState, useEffect } from 'react'
import { gymAPI } from '../api'
import { Button } from '../components/common/Button'
import { Input } from '../components/common/FormElements'
import { Modal, ConfirmModal } from '../components/common/Modal'
import { Table, Pagination } from '../components/common/Table'
import { Card } from '../components/common'
import { Edit2, Trash2, Plus } from 'lucide-react'
import { toast } from 'react-toastify'

export const GymsPage = () => {
  const [gyms, setGyms] = useState([])
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 })
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    fetchGyms()
  }, [pagination.page])

  const fetchGyms = async () => {
    try {
      setLoading(true)
      const response = await gymAPI.getAll({ page: pagination.page, limit: pagination.limit })
      setGyms(response.data.data)
      setPagination((prev) => ({ ...prev, total: response.data.pagination.total }))
    } catch (error) {
      toast.error('Failed to fetch gyms')
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name) newErrors.name = 'Name is required'
    if (!formData.address) newErrors.address = 'Address is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async () => {
    if (!validateForm()) return

    try {
      if (editingId) {
        await gymAPI.update(editingId, formData)
        toast.success('Gym updated successfully')
      } else {
        await gymAPI.create(formData)
        toast.success('Gym created successfully')
      }
      setShowModal(false)
      resetForm()
      fetchGyms()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed')
    }
  }

  const handleEdit = (gym) => {
    setFormData({
      name: gym.name,
      address: gym.address,
      phone: gym.phone || '',
    })
    setEditingId(gym._id)
    setShowModal(true)
  }

  const handleDelete = async () => {
    try {
      await gymAPI.delete(editingId)
      toast.success('Gym deleted successfully')
      setShowDeleteModal(false)
      fetchGyms()
    } catch (error) {
      toast.error('Failed to delete gym')
    }
  }

  const resetForm = () => {
    setFormData({ name: '', address: '', phone: '' })
    setErrors({})
    setEditingId(null)
  }

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'address', label: 'Address' },
    { key: 'phone', label: 'Phone' },
    {
      key: '_id',
      label: 'Actions',
      render: (value) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(gyms.find((g) => g._id === value))}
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
        <h1 className="text-3xl font-bold text-gray-900">Gyms</h1>
        <Button
          variant="primary"
          onClick={() => {
            resetForm()
            setShowModal(true)
          }}
        >
          <Plus size={20} className="mr-2" />
          Add Gym
        </Button>
      </div>

      <Card>
        <Table columns={columns} data={gyms} loading={loading} />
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
        title={editingId ? 'Edit Gym' : 'Add Gym'}
        onSubmit={handleSave}
      >
        <Input
          label="Gym Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          error={errors.name}
          required
        />
        <Input
          label="Address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          error={errors.address}
          required
        />
        <Input
          label="Phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
      </Modal>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Gym"
        message="Are you sure you want to delete this gym?"
      />
    </div>
  )
}
