import { useState, useEffect } from 'react'
import { dashboardAPI } from '../api'
import { Card, Loading, Alert } from '../components/common'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export const DashboardPage = () => {
  const [summary, setSummary] = useState(null)
  const [members, setMembers] = useState(null)
  const [revenue, setRevenue] = useState(null)
  const [gymStats, setGymStats] = useState(null)
  const [recentActivity, setRecentActivity] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [summaryRes, membersRes, revenueRes, gymRes, activityRes] = await Promise.all([
          dashboardAPI.getSummary(),
          dashboardAPI.getMembersInsights(),
          dashboardAPI.getRevenueInsights(),
          dashboardAPI.getGymStats(),
          dashboardAPI.getRecentActivity(),
        ])

        setSummary(summaryRes.data.data)
        setMembers(membersRes.data.data)
        setRevenue(revenueRes.data.data)
        setGymStats(gymRes.data.data)
        setRecentActivity(activityRes.data.data)
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch dashboard data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) return <Loading />

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

      {error && <Alert variant="error" message={error} />}

      {/* Summary Cards */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="text-center">
            <p className="text-gray-600 text-sm">Total Gyms</p>
            <p className="text-3xl font-bold text-blue-600">{summary.totalGyms}</p>
          </Card>
          <Card className="text-center">
            <p className="text-gray-600 text-sm">Total Owners</p>
            <p className="text-3xl font-bold text-purple-600">{summary.totalOwners}</p>
          </Card>
          <Card className="text-center">
            <p className="text-gray-600 text-sm">Total Members</p>
            <p className="text-3xl font-bold text-green-600">{summary.totalMembers}</p>
          </Card>
          <Card className="text-center">
            <p className="text-gray-600 text-sm">Total Plans</p>
            <p className="text-3xl font-bold text-orange-600">{summary.totalPlans}</p>
          </Card>
        </div>
      )}

      {/* Members Insights */}
      {members && (
        <Card>
          <h2 className="text-xl font-bold mb-4">Members Insights</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Active Members</p>
              <p className="text-2xl font-bold text-green-600">{members.activeMembers}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm">Expired Members</p>
              <p className="text-2xl font-bold text-red-600">{members.expiredMembers}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm">Expiring Soon</p>
              <p className="text-2xl font-bold text-yellow-600">{members.expiringMembers}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Revenue Chart */}
      {revenue?.monthlyRevenue && (
        <Card>
          <h2 className="text-xl font-bold mb-4">Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenue.monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#0ea5e9"
                name="Revenue (₹)"
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-sm text-gray-600 mt-4">
            Total Revenue: <span className="font-bold">₹{revenue.totalRevenue}</span>
          </p>
        </Card>
      )}

      {/* Gym Stats */}
      {gymStats && gymStats.length > 0 && (
        <Card>
          <h2 className="text-xl font-bold mb-4">Gym-wise Statistics</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={gymStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="gym_name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="members_count" fill="#0ea5e9" name="Members" />
              <Bar dataKey="revenue" fill="#10b981" name="Revenue" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* Recent Activity */}
      {recentActivity && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h2 className="text-xl font-bold mb-4">Recent Members</h2>
            <div className="space-y-2">
              {recentActivity.recentMembers?.slice(0, 5).map((member) => (
                <div key={member._id} className="border-b pb-2">
                  <p className="font-semibold">{member.name}</p>
                  <p className="text-sm text-gray-600">{member.phone}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="text-xl font-bold mb-4">Recent Gyms</h2>
            <div className="space-y-2">
              {recentActivity.recentGyms?.slice(0, 5).map((gym) => (
                <div key={gym._id} className="border-b pb-2">
                  <p className="font-semibold">{gym.name}</p>
                  <p className="text-sm text-gray-600">{gym.address}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
