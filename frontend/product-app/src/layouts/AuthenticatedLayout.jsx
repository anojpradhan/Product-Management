import { useState, useEffect } from "react";
import { Layout, Menu, Typography, Button, Drawer, Grid, Avatar } from "antd";
import {
  DashboardOutlined,
  ShoppingOutlined,
  DollarOutlined,
  MenuOutlined,
  CloseOutlined,
  UserOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Header, Content, Sider } = Layout;
const { Title } = Typography;
const { useBreakpoint } = Grid;

export default function AuthenticatedLayout({ children }) {
  const screens = useBreakpoint();
  const navigate = useNavigate();
  const [drawerVisible, setDrawerVisible] = useState(false);

  const menuItems = [
    { key: "dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
    { key: "products", icon: <ShoppingOutlined />, label: "Products" },
    { key: "sales", icon: <DollarOutlined />, label: "Sales" },
  ];

  const handleMenuClick = ({ key }) => {
    if (!screens.md) setDrawerVisible(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const sidebarContent = (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div
        style={{
          padding: "24px 16px",
          borderBottom: "1px solid #f0f0f0",
          textAlign: "center",
        }}
      >
        <Title level={5} style={{ margin: 0, color: "#d46b08" }}>
          Stock Panel
        </Title>
      </div>
      <Menu
        mode="inline"
        items={menuItems}
        onClick={handleMenuClick}
        style={{ flex: 1, borderRight: 0, fontSize: "16px", marginTop: 8 }}
      />
      <Button
        type="primary"
        onClick={handleLogout}
        style={{ margin:0, width:"112px", fontSize: "16px" }}
        block
        icon={<LogoutOutlined />}
      >
        Logout
      </Button>
    </div>
  );

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {screens.md && (
        <Sider
          width={240}
          style={{
            background: "#ffffff",
            borderRight: "1px solid #ffe7ba",
            boxShadow: "2px 0 6px rgba(0,0,0,0.05)",
          }}
        >
          {sidebarContent}
        </Sider>
      )}

      <Layout>
        <Header
          style={{
            background: "#ffffff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 16px",
            borderBottom: "1px solid #ffe7ba",
            boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
          }}
        >
          {!screens.md && (
            <Button
              type="text"
              icon={<MenuOutlined />}
              onClick={() => setDrawerVisible(true)}
            />
          )}
          <Title
            level={4}
            style={{ margin: 0, color: "#d46b08", textAlign: "center" }}
          >
            PMS
          </Title>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Avatar
              icon={<UserOutlined />}
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/")}
            />
          </div>
        </Header>

        {!screens.md && (
          <Drawer
            title="Menu"
            placement="left"
            onClose={() => setDrawerVisible(false)}
            open={drawerVisible}
            closeIcon={<CloseOutlined />}
          >
            {sidebarContent}
          </Drawer>
        )}

        <Content
          style={{
            background: "#ffffff",
            padding: screens.md ? "24px" : "16px",
            minHeight: "calc(100vh - 64px)",
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
