import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from '../pages/(dashboard)/dashboard'
import Login from '../pages/(auth)/Login'
import Register from '../pages/(auth)/Register'
import DashboardLayout from './dashboard-layout'

const Layout = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<div> welcome to real savers</div>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* routes with header and sidebar */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Home/>} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default Layout
