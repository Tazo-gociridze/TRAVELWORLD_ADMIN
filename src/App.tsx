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

  // Обновленные стили для кнопок: строгие, официальные и четкие
  const baseTab =
    "flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-medium transition-all duration-150 no-underline select-none border";
  
  const activeTab = 
    "bg-white text-blue-600 shadow-sm border-gray-200";
    
  const inactiveTab = 
    "text-gray-500 hover:text-gray-800 hover:bg-gray-200/50 border-transparent";

  return (
    <Layout style={{ minHeight: "100vh", backgroundColor: "#f5f7fa" }}>
      <Layout style={{ backgroundColor: "transparent" }}>

        <Header
          className="flex items-center justify-between px-8 border-b border-gray-200/80 shadow-sm"
          style={{ background: colorBgContainer, height: "72px" }}
        >
          {/* Логотип (остался изначальным) */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-600" />
            <span className="text-base font-semibold tracking-widest text-gray-800">
              TRAVEL<span className="text-blue-600">WORLD</span> ADMIN
            </span>
          </div>

          {/* Практичная и официальная навигация */}
          <nav className="flex items-center gap-1 bg-gray-100/80 rounded-lg p-1 border border-gray-200/60">
            <NavLink
              to="/tours"
              className={({ isActive }) =>
                `${baseTab} ${isActive ? activeTab : inactiveTab}`
              }
            >
              <Plane size={16} strokeWidth={2} />
              საერთაშორისო ტურები
            </NavLink>
            <NavLink
              to="/domestic-tours"
              className={({ isActive }) =>
                `${baseTab} ${isActive ? activeTab : inactiveTab}`
              }
            >
              <MapPin size={16} strokeWidth={2} />
              შიდა ტურები
            </NavLink>
          </nav>
          
          {/* Блок для выравнивания (чтобы меню было по центру) */}
          <div className="w-[180px]"></div>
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