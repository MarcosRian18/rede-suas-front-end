import Header from './Header';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div className="layout-container">
      <Header />
      
      <div className="content-wrapper">
        <div className="sidebar-wrapper">
          <Sidebar />
        </div>
        
        <div className="main-wrapper">
          <main>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}