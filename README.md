# Gym Management Frontend

A modern, responsive React frontend for the Gym Management Application built with Vite, Tailwind CSS, and modern JavaScript.

## Features

- ✅ **Authentication** - Login with JWT tokens
- ✅ **Dashboard** - Real-time analytics and insights
- ✅ **Members Management** - CRUD operations with pagination and search
- ✅ **Gyms Management** - Create, update, delete gyms
- ✅ **Plans Management** - Manage membership plans
- ✅ **Owners Management** - Manage gym owners
- ✅ **Responsive Design** - Mobile-friendly UI
- ✅ **Real-time Charts** - Revenue analytics with Recharts
- ✅ **Form Validation** - Comprehensive input validation
- ✅ **Error Handling** - Toast notifications for user feedback
- ✅ **Loading States** - Skeleton loaders and spinners
- ✅ **Modal Dialogs** - Confirm actions before deletion

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| Vite | Build tool |
| Tailwind CSS | Styling |
| React Router | Navigation |
| Axios | API calls |
| Zustand | State management |
| Recharts | Data visualization |
| React Toastify | Notifications |
| Lucide React | Icons |

## Project Structure

```
gym_frontend/
├── src/
│   ├── api/                 # API integration
│   │   ├── client.js        # Axios instance with interceptors
│   │   └── index.js         # API endpoints
│   │
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── FormElements.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Table.jsx
│   │   │   └── index.js
│   │   ├── layout/          # Layout components
│   │   │   └── Layout.jsx   # Sidebar and Topbar
│   │   └── ProtectedRoute.jsx
│   │
│   ├── pages/               # Page components
│   │   ├── LoginPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── MembersPage.jsx
│   │   ├── GymsPage.jsx
│   │   ├── PlansPage.jsx
│   │   └── OwnersPage.jsx
│   │
│   ├── hooks/               # Custom React hooks
│   │   ├── useAsync.js
│   │   └── useDebounce.js
│   │
│   ├── stores/              # State management (Zustand)
│   │   └── authStore.js
│   │
│   ├── utils/               # Utility functions
│   │   └── memberUtils.js
│   │
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .env.example
```

## Installation & Setup

### 1. Install Dependencies
```bash
cd gym_frontend
npm install
```

### 2. Environment Configuration
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
VITE_API_URL=http://localhost:5000/api/v1
```

### 3. Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
```

## Key Features

### 1. Authentication
- Email/password login with JWT
- Token stored in localStorage
- Automatic logout on token expiration
- Protected routes for authenticated users

### 2. Dashboard
- Total counts (Gyms, Owners, Members, Plans)
- Member insights (active, expired, expiring soon)
- Monthly revenue chart
- Gym-wise statistics
- Recent activity feed

### 3. Members Management
- List members with pagination
- Search by name or phone (debounced)
- Filter by gym
- Add/Edit/Delete members
- Status badges (Active/Expired/Expiring Soon)
- Expiry date calculation

### 4. Gyms Management
- CRUD operations
- Pagination support
- Search functionality

### 5. Plans Management
- Create/Update/Delete plans
- Price and validity management
- Currency formatting

### 6. Owners Management
- Manage gym owners
- Full CRUD operations
- Paginated list

## Component Examples

### Button Component
```jsx
<Button 
  variant="primary" 
  size="md" 
  loading={false}
  onClick={handleClick}
>
  Click Me
</Button>
```

### Modal Component
```jsx
<Modal
  isOpen={isOpen}
  onClose={handleClose}
  title="Add Member"
  onSubmit={handleSubmit}
>
  <Input label="Name" required />
</Modal>
```

### Table Component
```jsx
<Table 
  columns={columns}
  data={data}
  loading={loading}
  onSort={handleSort}
/>
```

## API Integration

All API calls are handled through the `src/api/index.js` file:

```javascript
import { memberAPI, gymAPI, planAPI } from '../api'

// Get members with pagination
const response = await memberAPI.getAll({ 
  page: 1, 
  limit: 10,
  search: 'john'
})

// Create member
await memberAPI.create({ name: 'John', phone: '123456' })

// Update member
await memberAPI.update(id, { name: 'Jane' })

// Delete member
await memberAPI.delete(id)
```

## State Management

Using Zustand for lightweight state management:

```javascript
import { useAuthStore } from '../stores/authStore'

const { user, token, setUser, logout } = useAuthStore()
```

## Styling

Using Tailwind CSS for utility-first styling. All components are responsive and mobile-friendly.

Key utility classes:
- `p-4` - Padding
- `bg-blue-600` - Background color
- `text-gray-900` - Text color
- `rounded-lg` - Border radius
- `shadow-md` - Box shadow
- `flex`, `grid` - Layout
- `md:`, `lg:` - Responsive breakpoints

## Custom Hooks

### useAsync
```javascript
const { execute, data, status, isLoading } = useAsync(asyncFunction)
await execute(args)
```

### useDebounce
```javascript
const debouncedSearch = debounce(searchFunction, 500)
```

## Error Handling

- Try-catch blocks for API calls
- Toast notifications for errors
- Automatic redirect to login on 401
- Validation error messages in forms

## Performance Optimizations

- Debounced search to reduce API calls
- Pagination to avoid loading large datasets
- Lazy loading components
- Memoization where needed
- Efficient re-renders

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Follow these guidelines:
1. Use functional components
2. Keep components small and reusable
3. Use Tailwind CSS for styling
4. Add error handling
5. Add loading states
6. Use proper TypeScript types (when applicable)

## Troubleshooting

### API Connection Error
- Ensure backend is running on `http://localhost:5000`
- Check `VITE_API_URL` in `.env.local`
- Check CORS settings on backend

### Login Issues
- Verify credentials
- Check if backend is running
- Check browser console for errors

### Styling Issues
- Run `npm run build` to rebuild Tailwind
- Clear browser cache
- Ensure `tailwind.config.js` is correct

## Future Enhancements

- [ ] Dark mode support
- [ ] Export data to CSV/PDF
- [ ] Advanced analytics
- [ ] Member attendance tracking
- [ ] Payment integration
- [ ] Email notifications
- [ ] SMS alerts
- [ ] QR code generation
- [ ] Bulk import/export

## License

ISC

---

**Made with ❤️ for Gym Management**
