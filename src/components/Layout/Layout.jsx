
import Sidebar from "./Sidebar";
import TopHeader from "./TopHeader";
import "./Layout.css";

function Layout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-area">
          <TopHeader />
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
