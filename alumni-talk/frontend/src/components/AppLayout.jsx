import Navbar from './Navbar'
import Sidebar from './Sidebar'
import './AppLayout.css'

export default function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Navbar />
      <div className="app-layout__body">
        <Sidebar />
        <main className="app-layout__content">{children}</main>
      </div>
    </div>
  )
}
