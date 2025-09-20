import { useState } from "react";
import {
  Layout,
  Menu,
  Button,
  Card,
  Statistic,
  Table,
  Avatar,
  Badge,
  Input,
  Space,
  Typography,
  Row,
  Col,
  Divider,
} from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SearchOutlined,
  BellOutlined,
  UserOutlined,
  SettingOutlined,
  SunOutlined,
  MoonOutlined,
  HomeOutlined,
  ProjectOutlined,
  DashboardOutlined,
  UserOutlined as UserIcon,
  FileTextOutlined,
  TeamOutlined,
  ShopOutlined,
  BookOutlined,
  GlobalOutlined,
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  ArrowRightOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import "./App.css";

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

function App() {
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [theme, setTheme] = useState("light");

  // Sample data for charts
  const projectionData = [
    { month: "Jan", projections: 15, actuals: 12 },
    { month: "Feb", projections: 18, actuals: 16 },
    { month: "Mar", projections: 22, actuals: 20 },
    { month: "Apr", projections: 28, actuals: 25 },
    { month: "May", projections: 25, actuals: 23 },
    { month: "Jun", projections: 30, actuals: 28 },
  ];

  const revenueData = [
    { month: "Jan", current: 12, previous: 15 },
    { month: "Feb", current: 16, previous: 18 },
    { month: "Mar", current: 20, previous: 22 },
    { month: "Apr", current: 25, previous: 28 },
    { month: "May", current: 23, previous: 25 },
    { month: "Jun", current: 28, previous: 30 },
  ];

  const salesData = [
    { name: "Direct", value: 300.56, color: "#8884d8" },
    { name: "Affiliate", value: 135.18, color: "#82ca9d" },
    { name: "Sponsored", value: 154.02, color: "#ffc658" },
    { name: "E-mail", value: 48.96, color: "#ff7300" },
  ];

  const topProductsData = [
    {
      name: "ASOS Ridley High Waist",
      price: 79.49,
      quantity: 82,
      amount: 6518.18,
    },
    {
      name: "Marco Lightweight Shirt",
      price: 128.5,
      quantity: 37,
      amount: 4754.5,
    },
    { name: "Half Sleeve Shirt", price: 39.99, quantity: 64, amount: 2559.36 },
    { name: "Lightweight Jacket", price: 20.0, quantity: 184, amount: 3680.0 },
    { name: "Marco Shoes", price: 79.49, quantity: 64, amount: 1965.81 },
  ];

  const revenueByLocation = [
    { city: "New York", revenue: 72 },
    { city: "San Francisco", revenue: 39 },
    { city: "Sydney", revenue: 25 },
    { city: "Singapore", revenue: 61 },
  ];

  const notifications = [
    { text: "You have a bug that needs...", time: "Just now" },
    { text: "New user registered", time: "59 minutes ago" },
    { text: "You have a bug that needs...", time: "12 hours ago" },
    { text: "Andi Lane subscribed to you", time: "Today, 11:59 AM" },
  ];

  const activities = [
    { text: "You have a bug that needs...", time: "Just now" },
    { text: "Released a new version", time: "59 minutes ago" },
    { text: "Submitted a bug", time: "12 hours ago" },
    { text: "Modified A data in Page X", time: "Today, 11:59 AM" },
    { text: "Deleted a page in Project X", time: "Feb 2, 2023" },
  ];

  const contacts = [
    { name: "Natali Craig", avatar: "NC" },
    { name: "Drew Cano", avatar: "DC" },
    { name: "Orlando Diggs", avatar: "OD" },
    { name: "Andi Lane", avatar: "AL" },
    { name: "Kate Morrison", avatar: "KM" },
    { name: "Koray Okumus", avatar: "KO" },
  ];

  const leftMenuItems = [
    {
      key: "favorites",
      label: "Favorites",
      type: "group",
      children: [
        { key: "overview", icon: <HomeOutlined />, label: "Overview" },
        { key: "projects", icon: <ProjectOutlined />, label: "Projects" },
      ],
    },
    {
      key: "dashboards",
      label: "Dashboards",
      type: "group",
      children: [
        { key: "default", icon: <DashboardOutlined />, label: "Default" },
        { key: "ecommerce", icon: <ShopOutlined />, label: "eCommerce" },
        { key: "projects-dash", icon: <ProjectOutlined />, label: "Projects" },
        { key: "courses", icon: <BookOutlined />, label: "Online Courses" },
      ],
    },
    {
      key: "pages",
      label: "Pages",
      type: "group",
      children: [
        { key: "profile", icon: <UserIcon />, label: "User Profile" },
        { key: "overview-page", icon: <HomeOutlined />, label: "Overview" },
        { key: "projects-page", icon: <ProjectOutlined />, label: "Projects" },
        { key: "campaigns", icon: <GlobalOutlined />, label: "Campaigns" },
        { key: "documents", icon: <FileTextOutlined />, label: "Documents" },
        { key: "followers", icon: <TeamOutlined />, label: "Followers" },
      ],
    },
    {
      key: "account",
      label: "Account",
      type: "group",
      children: [
        { key: "corporate", icon: <GlobalOutlined />, label: "Corporate" },
        { key: "blog", icon: <FileTextOutlined />, label: "Blog" },
        { key: "social", icon: <TeamOutlined />, label: "Social" },
      ],
    },
  ];

  const productColumns = [
    { title: "Name", dataIndex: "name", key: "name" },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price) => `$${price}`,
    },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount) => `$${amount.toLocaleString()}`,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {/* Left Sidebar */}
      <Sider
        trigger={null}
        collapsible
        collapsed={leftCollapsed}
        width={280}
        style={{
          background: "#fff",
          boxShadow: "2px 0 8px rgba(0,0,0,0.1)",
          position: "fixed",
          height: "100vh",
          left: 0,
          top: 0,
          zIndex: 1000,
        }}
      >
        <div style={{ padding: "20px", borderBottom: "1px solid #f0f0f0" }}>
          <Title level={3} style={{ margin: 0, color: "#1890ff" }}>
            ByeWind
          </Title>
        </div>
        <Menu
          mode="inline"
          defaultSelectedKeys={["default"]}
          style={{ border: "none", padding: "10px 0" }}
          items={leftMenuItems}
        />
      </Sider>

      {/* Main Layout */}
      <Layout
        style={{
          marginLeft: leftCollapsed ? 80 : 280,
          marginRight: rightCollapsed ? 0 : 320, // Change back to 0 when collapsed
          transition: "margin 0.2s",
        }}
      >
        {/* Header */}
        <Header
          style={{
            background: "#fff",
            padding: "0 20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "sticky",
            top: 0,
            zIndex: 999,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <Button
              type="text"
              icon={
                leftCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />
              }
              onClick={() => setLeftCollapsed(!leftCollapsed)}
              style={{ fontSize: "16px" }}
            />
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Text>Dashboards</Text>
              <Text style={{ color: "#999" }}>/</Text>
              <Text style={{ color: "#1890ff" }}>Default</Text>
            </div>
          </div>

          <Space size="middle">
            <Input
              placeholder="Search..."
              prefix={<SearchOutlined />}
              style={{ width: 200 }}
            />
            <Button
              type="text"
              icon={theme === "light" ? <MoonOutlined /> : <SunOutlined />}
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            />
            <Badge count={5}>
              <Button type="text" icon={<BellOutlined />} />
            </Badge>
            <Button type="text" icon={<UserOutlined />} />
            <Button type="text" icon={<SettingOutlined />} />
            <Button
              type="text"
              icon={
                rightCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />
              }
              onClick={() => setRightCollapsed(!rightCollapsed)}
            />
          </Space>
        </Header>

        {/* Main Content */}
        <Content style={{ padding: "20px" }}>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {/* Main Dashboard Content */}
            <div style={{ flex: 1, minWidth: "800px" }}>
              <Title level={2} style={{ marginBottom: "20px" }}>
                eCommerce
              </Title>
              <Row gutter={[16, 16]}>
                {/* Left side: Statistics (2x2 grid) */}
                <Col xs={24} lg={12}>
                  <Row gutter={[16, 16]}>
                    <Col xs={12}>
                      <Card>
                        <Statistic
                          title="Customers"
                          value={3781}
                          valueStyle={{ color: "#3f8600" }}
                          suffix={
                            <span
                              style={{ color: "#3f8600", fontSize: "12px" }}
                            >
                              +11.01%
                            </span>
                          }
                        />
                      </Card>
                    </Col>
                    <Col xs={12}>
                      <Card>
                        <Statistic
                          title="Orders"
                          value={1219}
                          valueStyle={{ color: "#cf1322" }}
                          suffix={
                            <span
                              style={{ color: "#cf1322", fontSize: "12px" }}
                            >
                              -0.03%
                            </span>
                          }
                        />
                      </Card>
                    </Col>
                    <Col xs={12}>
                      <Card>
                        <Statistic
                          title="Revenue"
                          value={695}
                          prefix="$"
                          valueStyle={{ color: "#3f8600" }}
                          suffix={
                            <span
                              style={{ color: "#3f8600", fontSize: "12px" }}
                            >
                              +15.03%
                            </span>
                          }
                        />
                      </Card>
                    </Col>
                    <Col xs={12}>
                      <Card>
                        <Statistic
                          title="Growth"
                          value={30.1}
                          valueStyle={{ color: "#3f8600" }}
                          suffix={
                            <span>
                              <span style={{ color: "#3f8600" }}>%</span>
                              <span
                                style={{
                                  color: "#3f8600",
                                  fontSize: "12px",
                                  marginLeft: "8px",
                                }}
                              >
                                +6.08%
                              </span>
                            </span>
                          }
                        />
                      </Card>
                    </Col>
                  </Row>
                </Col>

                {/* Right side: Chart */}
                <Col xs={24} lg={12}>
                  <Card
                    title="Projections vs Actuals"
                    style={{ height: "300px" }}
                  >
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={projectionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="projections" fill="#8884d8" />
                        <Bar dataKey="actuals" fill="#82ca9d" />
                      </BarChart>
                    </ResponsiveContainer>
                  </Card>
                </Col>
              </Row>

              {/* Charts Row */}
              <Row gutter={[16, 16]} style={{ marginBottom: "20px" }}>
                <Col xs={24} lg={12}>
                <Card title="Revenue" style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "20px",
                  }}
                >
                  <div>
                    <Text strong>Current Week $58,211</Text>
                  </div>
                  <div>
                    <Text>Previous Week $68,768</Text>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="current"
                      stroke="#1890ff"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="previous"
                      stroke="#52c41a"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
                </Col>
                <Col xs={24} lg={12}>
                  <Card title="Revenue by Location" style={{ height: "300px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        height: "100%",
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            width: "200px",
                            height: "150px",
                            background: "#f0f0f0",
                            borderRadius: "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Text style={{ color: "#999" }}>World Map</Text>
                        </div>
                      </div>
                      <div style={{ flex: 1, paddingLeft: "20px" }}>
                        {revenueByLocation.map((location, index) => (
                          <div
                            key={index}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              marginBottom: "8px",
                            }}
                          >
                            <Text>{location.city}</Text>
                            <Text strong>{location.revenue}K</Text>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </Col>
              </Row>

              {/* Bottom Row */}
              <Row gutter={[16, 16]}>
                <Col xs={24} lg={14}>
                  <Card title="Top Selling Products">
                    <Table
                      dataSource={topProductsData}
                      columns={productColumns}
                      pagination={false}
                      size="small"
                    />
                  </Card>
                </Col>
                <Col xs={24} lg={10}>
                  <Card title="Total Sales">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "20px",
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <ResponsiveContainer width="100%" height={200}>
                          <PieChart>
                            <Pie
                              data={salesData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              dataKey="value"
                            >
                              {salesData.map((entry, index) => (
                                <Cell
                                  key={`cell-${index}`}
                                  fill={entry.color}
                                />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                        <div
                          style={{ textAlign: "center", marginTop: "-60px" }}
                        >
                          <Text strong style={{ fontSize: "18px" }}>
                            38.6%
                          </Text>
                        </div>
                      </div>
                      <div style={{ flex: 1 }}>
                        {salesData.map((item, index) => (
                          <div
                            key={index}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              marginBottom: "8px",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              <div
                                style={{
                                  width: "12px",
                                  height: "12px",
                                  backgroundColor: item.color,
                                  borderRadius: "2px",
                                }}
                              ></div>
                              <Text>{item.name}</Text>
                            </div>
                            <Text strong>${item.value}</Text>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </Col>
              </Row>
            </div>
          </div>
        </Content>
      </Layout>

      {/* Right Sidebar */}
      {!rightCollapsed && (
        <Sider
          trigger={null}
          width={320}
          style={{
            background: "#fff",
            boxShadow: "-2px 0 8px rgba(0,0,0,0.1)",
            position: "fixed",
            height: "100vh",
            right: 0,
            top: 0,
            zIndex: 1000,
          }}
        >
          <div style={{ padding: "20px", borderBottom: "1px solid #f0f0f0" }}>
            <Title level={4} style={{ margin: 0 }}>
              Activity Feed
            </Title>
          </div>

          <div
            style={{
              padding: "20px",
              height: "calc(100vh - 80px)",
              overflowY: "auto",
            }}
          >
            {/* Notifications */}
            <div style={{ marginBottom: "30px" }}>
              <Title level={5}>Notifications</Title>
              {notifications.map((notification, index) => (
                <div
                  key={index}
                  style={{
                    marginBottom: "12px",
                    padding: "8px",
                    background: "#f9f9f9",
                    borderRadius: "6px",
                  }}
                >
                  <Text>{notification.text}</Text>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#999",
                      marginTop: "4px",
                    }}
                  >
                    {notification.time}
                  </div>
                </div>
              ))}
            </div>

            <Divider />

            {/* Activities */}
            <div style={{ marginBottom: "30px" }}>
              <Title level={5}>Activities</Title>
              {activities.map((activity, index) => (
                <div
                  key={index}
                  style={{
                    marginBottom: "12px",
                    padding: "8px",
                    background: "#f9f9f9",
                    borderRadius: "6px",
                  }}
                >
                  <Text>{activity.text}</Text>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#999",
                      marginTop: "4px",
                    }}
                  >
                    {activity.time}
                  </div>
                </div>
              ))}
            </div>

            <Divider />

            {/* Contacts */}
            <div>
              <Title level={5}>Contacts</Title>
              {contacts.map((contact, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "12px",
                    padding: "8px",
                    background: "#f9f9f9",
                    borderRadius: "6px",
                  }}
                >
                  <Avatar
                    style={{ backgroundColor: "#1890ff", marginRight: "12px" }}
                  >
                    {contact.avatar}
                  </Avatar>
                  <Text>{contact.name}</Text>
                </div>
              ))}
            </div>
          </div>
        </Sider>
      )}
    </Layout>
  );
}

export default App;
