import { useState, useEffect } from 'react'
import { memberAPI, gymAPI, planAPI } from '../api'
import { useDebounce, debounce } from '../hooks/useDebounce'
import { getMemberStatus, getExpiryDate, formatDate, formatCurrency } from '../utils/memberUtils'
import { Button } from '../components/common/Button'
import { Input, Select } from '../components/common/FormElements'
import { Modal, ConfirmModal } from '../components/common/Modal'
import { Table, Pagination } from '../components/common/Table'
import { Card, StatusBadge, Loading, Alert } from '../components/common'
import { Edit2, Trash2, Plus } from 'lucide-react'
import { toast } from 'react-toastify'

export const MembersPage = () => {
  const [members, setMembers] = useState([])
  const [gyms, setGyms] = useState([])
  const [plans, setPlans] = useState([])
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [gymFilter, setGymFilter] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    gym_id: '',
    plan_id: '',
    plan_start_date: '',
  })
  const [errors, setErrors] = useState({})

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [gymsRes, plansRes] = await Promise.all([
          gymAPI.getAll(),
          planAPI.getAll(),
        ])
        setGyms(gymsRes.data.data)
        setPlans(plansRes.data.data)
      } catch (error) {
        toast.error('Failed to fetch data')
      }
    }

    fetchData()
  }, [])

  // Fetch members with pagination/search
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        setLoading(true)
        const params = {
          page: pagination.page,
          limit: pagination.limit,
          search,
          ...(gymFilter && { gymId: gymFilter }),
        }
        const response = await memberAPI.getAll(params)
        setMembers(response.data.data)
        setPagination((prev) => ({
          ...prev,
          total: response.data.pagination.total,
        }))
      } catch (error) {
        toast.error('Failed to fetch members')
      } finally {
        setLoading(false)
      }
    }

    const debouncedFetch = debounce(fetchMembers, 500)
    debouncedFetch()
  }, [pagination.page, search, gymFilter])

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name) newErrors.name = 'Name is required'
    if (!formData.phone) newErrors.phone = 'Phone is required'
    if (!formData.gym_id) newErrors.gym_id = 'Gym is required'
    if (!formData.plan_id) newErrors.plan_id = 'Plan is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async () => {
    if (!validateForm()) return

    try {
      if (editingId) {
        await memberAPI.update(editingId, formData)
        toast.success('Member updated successfully')
      } else {
        await memberAPI.create(formData)
        toast.success('Member created successfully')
      }
      setShowModal(false)
      resetForm()
      setPagination({ ...pagination, page: 1 })
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed')
    }
  }

  const handleEdit = (member) => {
    setFormData({
      name: member.name,
      phone: member.phone,
      address: member.address || '',
      gym_id: member.gym_id._id || member.gym_id,
      plan_id: member.plan_id._id || member.plan_id,
      plan_start_date: member.plan_start_date?.split('T')[0] || '',
    })
    setEditingId(member._id)
    setShowModal(true)
  }

  const handleDelete = async () => {
    try {
      await memberAPI.delete(editingId)
      toast.success('Member deleted successfully')
      setShowDeleteModal(false)
      setPagination({ ...pagination, page: 1 })
    } catch (error) {
      toast.error('Failed to delete member')
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      address: '',
      gym_id: '',
      plan_id: '',
      plan_start_date: '',
    })
    setErrors({})
    setEditingId(null)
  }

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'phone', label: 'Phone' },
    {
      key: 'gym_id',
      label: 'Gym',
      render: (value) => typeof value === 'object' ? value.name : value,
    },
    {
      key: 'plan_id',
      label: 'Plan',
      render: (value) => typeof value === 'object' ? value.name : value,
    },
    {
      key: 'plan_start_date',
      label: 'Start Date',
      render: (value) => formatDate(value),
    },
    {
      key: '_id',
      label: 'Expiry Date',
      render: (_, row) => {
        const plan = typeof row.plan_id === 'object' ? row.plan_id : null
        return plan ? formatDate(getExpiryDate(row.plan_start_date, plan.validity)) : '-'
      },
    },
    {
      key: '_id',
      label: 'Status',
      render: (_, row) => {
        const plan = typeof row.plan_id === 'object' ? row.plan_id : null
        const status = plan ? getMemberStatus(row.plan_start_date, plan.validity) : 'unknown'
        return <StatusBadge status={status} />
      },
    },
    {
      key: '_id',
      label: 'Actions',
      render: (value) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(members.find((m) => m._id === value))}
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
        <h1 className="text-3xl font-bold text-gray-900">Members</h1>
        <Button
          variant="primary"
          onClick={() => {
            resetForm()
            setShowModal(true)
          }}
        >
          <Plus size={20} className="mr-2" />
          Add Member
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            placeholder="Search by name or phone..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPagination({ ...pagination, page: 1 })
            }}
          />
          <Select
            options={gyms.map((gym) => ({ value: gym._id, label: gym.name }))}
            value={gymFilter}
            onChange={(e) => {
              setGymFilter(e.target.value)
              setPagination({ ...pagination, page: 1 })
            }}
          />
        </div>
      </Card>

      {/* Table */}
      <Card>
        <Table columns={columns} data={members} loading={loading} />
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

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false)
          resetForm()
        }}
        title={editingId ? 'Edit Member' : 'Add Member'}
        onSubmit={handleSave}
      >
        <div className="space-y-4">
          <Input
            label="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={errors.name}
            required
          />
          <Input
            label="Phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            error={errors.phone}
            required
          />
          <Input
            label="Address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
          <Select
            label="Gym"
            options={gyms.map((gym) => ({ value: gym._id, label: gym.name }))}
            value={formData.gym_id}
            onChange={(e) => setFormData({ ...formData, gym_id: e.target.value })}
            error={errors.gym_id}
            required
          />
          <Select
            label="Plan"
            options={plans.map((plan) => ({
              value: plan._id,
              label: `${plan.name} (₹${plan.price})`,
            }))}
            value={formData.plan_id}
            onChange={(e) => setFormData({ ...formData, plan_id: e.target.value })}
            error={errors.plan_id}
            required
          />
          <Input
            label="Plan Start Date"
            type="date"
            value={formData.plan_start_date}
            onChange={(e) => setFormData({ ...formData, plan_start_date: e.target.value })}
            required
          />
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Member"
        message="Are you sure you want to delete this member?"
      />
    </div>
  )
}
