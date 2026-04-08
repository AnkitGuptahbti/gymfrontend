import { useState, useEffect } from 'react'
import { ownerAPI } from '../api'
import { Button } from '../components/common/Button'
import { Input } from '../components/common/FormElements'
import { Modal, ConfirmModal } from '../components/common/Modal'
import { Table, Pagination } from '../components/common/Table'
import { Card } from '../components/common'
import { Edit2, Trash2, Plus } from 'lucide-react'
import { toast } from 'react-toastify'

export const OwnersPage = () => {
  const [owners, setOwners] = useState([])
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 })
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    fetchOwners()
  }, [pagination.page])

  const fetchOwners = async () => {
    try {
      setLoading(true)
      const response = await ownerAPI.getAll({ page: pagination.page, limit: pagination.limit })
      setOwners(response.data.data)
      setPagination((prev) => ({ ...prev, total: response.data.pagination.total }))
    } catch (error) {
      toast.error('Failed to fetch owners')
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name) newErrors.name = 'Name is required'
    if (!editingId && !formData.email) newErrors.email = 'Email is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async () => {
    if (!validateForm()) return

    try {
      if (editingId) {
        await ownerAPI.update(editingId, formData)
        toast.success('Owner updated successfully')
      } else {
        await ownerAPI.create(formData)
        toast.success('Owner created successfully')
      }
      setShowModal(false)
      resetForm()
      fetchOwners()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed')
    }
  }

  const handleEdit = (owner) => {
    setFormData({
      name: owner.name,
      email: owner.email,
      phone: owner.phone || '',
      address: owner.address || '',
    })
    setEditingId(owner._id)
    setShowModal(true)
  }

  const handleDelete = async () => {
    try {
      await ownerAPI.delete(editingId)
      toast.success('Owner deleted successfully')
      setShowDeleteModal(false)
      fetchOwners()
    } catch (error) {
      toast.error('Failed to delete owner')
    }
  }

  const resetForm = () => {
    setFormData({ name: '', email: '', phone: '', address: '' })
    setErrors({})
    setEditingId(null)
  }

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'address', label: 'Address' },
    {
      key: '_id',
      label: 'Actions',
      render: (value) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(owners.find((o) => o._id === value))}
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
        <h1 className="text-3xl font-bold text-gray-900">Owners</h1>
        <Button
          variant="primary"
          onClick={() => {
            resetForm()
            setShowModal(true)
          }}
        >
          <Plus size={20} className="mr-2" />
          Add Owner
        </Button>
      </div>

      <Card>
        <Table columns={columns} data={owners} loading={loading} />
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
        title={editingId ? 'Edit Owner' : 'Add Owner'}
        onSubmit={handleSave}
      >
        <Input
          label="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          error={errors.name}
          required
        />
        {!editingId && (
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            required
          />
        )}
        <Input
          label="Phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
        <Input
          label="Address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        />
      </Modal>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Owner"
        message="Are you sure you want to delete this owner?"
      />
    </div>
  )
}
