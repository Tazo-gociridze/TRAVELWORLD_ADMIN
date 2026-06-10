import React from "react";
import { Layout, theme } from "antd";
import { NavLink, Routes, Route } from "react-router-dom";
import { Plane, MapPin } from "lucide-react";
import DomesticToursAdminPanel from "./pages/domestic-tours-admin";
import ToursAdminPanel from "./pages/tours-admin-panel";

const { Header, Footer, Content } = Layout;

const App: React.FC = () => {
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const baseTab =
    "flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-medium transition-all duration-150 no-underline";
  const activeTab = "bg-white text-blue-700 shadow-sm ring-1 ring-black/[0.06]";
  const inactiveTab = "text-gray-500 hover:text-gray-800";

  return (
    <Layout style={{ minHeight: "100vh", backgroundColor: "#f5f7fa" }}>
      <Layout style={{ backgroundColor: "transparent" }}>

        <Header
          className="flex items-center justify-between px-6 border-b border-gray-200/80"
          style={{ background: colorBgContainer, height: "64px" }}
        >
          {/* Логотип */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-600" />
            <span className="text-base font-semibold tracking-widest text-gray-800">
              TRAVEL<span className="text-blue-600">WORLD</span> ADMIN
            </span>
          </div>

          {/* Навигация — сегментированный контрол */}
          <nav className="flex gap-x-3 bg-gray-100 rounded-2xl p-3">
            <NavLink
              to="/tours"
              className={({ isActive }) =>
                `${baseTab} ${isActive ? activeTab : inactiveTab}`
              }
            >
              <Plane size={15} strokeWidth={2} />
              ტურები
            </NavLink>
            <NavLink
              to="/domestic-tours"
              className={({ isActive }) =>
                `${baseTab} ${isActive ? activeTab : inactiveTab}`
              }
            >
              <MapPin size={15} strokeWidth={2} />
              შიდა ტურები
            </NavLink>
          </nav>
        </Header>

        <Content style={{ padding: "32px", flex: 1 }}>
          <div className="bg-white rounded-xl p-6 min-h-[300px] shadow-sm border border-gray-100">
            <Routes>
              <Route path="/tours" element={<ToursAdminPanel />} />
              <Route path="/domestic-tours" element={<DomesticToursAdminPanel />} />
              <Route
                path="/"
                element={
                  <div className="text-center py-12 text-gray-500 text-base">
                    გთხოვთ, აირჩიოთ სასურველი მენიუ ზემოთ.
                  </div>
                }
              />
            </Routes>
          </div>
        </Content>

        <Footer
          className="text-gray-400 text-xs tracking-wider"
          style={{ textAlign: "center", background: "transparent" }}
        >
          © {new Date().getFullYear()} TRAVEL WORLD ADMIN. ALL RIGHTS RESERVED.
        </Footer>
      </Layout>
    </Layout>
  );
};

export default App;