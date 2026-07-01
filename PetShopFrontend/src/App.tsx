import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLogin from './pages/admin/AdminLogin/AdminLogin'
import CategoryForm from './pages/admin/CategoryForm/CategoryForm'
import CategoryList from './pages/admin/CategoryList/CategoryList'
import Dashboard from './pages/admin/Dashboard/Dashboard'
import OrderList from './pages/admin/OrderList/OrderList'
import ProductForm from './pages/admin/ProductForm/ProductForm'
import ProductList from './pages/admin/ProductList/ProductList'
import UserForm from './pages/admin/UserForm/UserForm'
import UserList from './pages/admin/UserList/UserList'
import About from './pages/client/About/About'
import Cart from './pages/client/Cart/Cart'
import Contact from './pages/client/Contact/Contact'
import ContactEdit from './pages/client/ContactEdit/ContactEdit'
import ContactSpringForm from './pages/client/ContactSpringForm/ContactSpringForm'
import ContactSpringFormEdit from './pages/client/ContactSpringFormEdit/ContactSpringFormEdit'
import Faq from './pages/client/Faq/Faq'
import ForgotPassword from './pages/client/ForgotPassword/ForgotPassword'
import Home from './pages/client/Home/Home'
import ProductDetail from './pages/client/ProductDetail/ProductDetail'
import Signup from './pages/client/Signup/Signup'
import UserLogin from './pages/client/UserLogin/UserLogin'
import AdminChat from './pages/admin/AdminChat/AdminChat'
import './App.css'

function App() {
  return (
    <div className="app-root">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/index" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/lienhe" element={<Contact />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contact/view" element={<Contact />} />
        <Route path="/contact/contact" element={<Contact />} />
        <Route path="/contact-sf" element={<ContactSpringForm />} />
        <Route path="/contact/view-sf" element={<ContactSpringForm />} />
        <Route path="/contact/contact-sf" element={<ContactSpringForm />} />
        <Route path="/contact-edit" element={<ContactEdit />} />
        <Route path="/contact-edit/:id" element={<ContactEdit />} />
        <Route path="/contact/edit" element={<ContactEdit />} />
        <Route path="/contact/edit/:id" element={<ContactEdit />} />
        <Route path="/contact/contact-edit" element={<ContactEdit />} />
        <Route path="/contact/contact-edit/:id" element={<ContactEdit />} />
        <Route path="/contact-sf-edit" element={<ContactSpringFormEdit />} />
        <Route path="/contact-sf-edit/:id" element={<ContactSpringFormEdit />} />
        <Route path="/contact/edit-sf" element={<ContactSpringFormEdit />} />
        <Route path="/contact/edit-sf/:id" element={<ContactSpringFormEdit />} />
        <Route path="/contact/contact-sf-edit" element={<ContactSpringFormEdit />} />
        <Route path="/contact/contact-sf-edit/:id" element={<ContactSpringFormEdit />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/cart-view" element={<Cart />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/product-detail/:id" element={<ProductDetail />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/home" element={<Dashboard />} />
        <Route path="/admin/categories" element={<CategoryList />} />
        <Route path="/admin/category/list" element={<CategoryList />} />
        <Route path="/admin/categories/add" element={<CategoryForm />} />
        <Route path="/admin/category/add" element={<CategoryForm />} />
        <Route path="/admin/categories/edit/:id" element={<CategoryForm />} />
        <Route path="/admin/category/edit/:id" element={<CategoryForm />} />
        <Route path="/admin/products" element={<ProductList />} />
        <Route path="/admin/product/list" element={<ProductList />} />
        <Route path="/admin/products/add" element={<ProductForm />} />
        <Route path="/admin/product/add" element={<ProductForm />} />
        <Route path="/admin/products/edit/:id" element={<ProductForm />} />
        <Route path="/admin/product/edit/:id" element={<ProductForm />} />
        <Route path="/admin/users" element={<UserList />} />
        <Route path="/admin/user/list" element={<UserList />} />
        <Route path="/admin/users/add" element={<UserForm />} />
        <Route path="/admin/user/add" element={<UserForm />} />
        <Route path="/admin/users/edit/:id" element={<UserForm />} />
        <Route path="/admin/user/edit/:id" element={<UserForm />} />
        <Route path="/admin/orders" element={<OrderList />} />
        <Route path="/admin/order/list" element={<OrderList />} />
        <Route path="/admin/chat" element={<AdminChat />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
