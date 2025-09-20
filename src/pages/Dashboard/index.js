import React, { useState, useEffect } from 'react';
import {
  Layout,
  Card,
  Row,
  Col,
  Typography,
  Table,
  Progress,
  Switch,
  Avatar,
  Badge,
  Space,
  Button,
  Input,
  Dropdown,
  Menu,
  Drawer
} from 'antd';
import {
  MenuOutlined,
  SearchOutlined,
  BellOutlined,
  UserOutlined,
  SettingOutlined,
  HomeOutlined,
  ProjectOutlined,
  ShoppingCartOutlined,
  BookOutlined,
  TeamOutlined,
  PieChartOutlined,
  FileTextOutlined,
  HeartOutlined,
  ShareAltOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  MoreOutlined
} from '@ant-design/icons';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;
const { Search } = Input;

// Mock data
const revenueData = [
  { month: 'Jan', current: 20000, previous: 15000 },
  { month: 'Feb', current: 18000, previous: 22000 },
  { month: 'Mar', current: 25000, previous: 18000 },
  { month: 'Apr', current: 35000, previous: 28000 },
  { month: 'May', current: 45000, previous: 35000 },
  { month: 'Jun', current: 58211, previous: 48768 }
];

const projectionsData = [
  { month: 'Jan', projections: 30, actuals: 25 },
  { month: 'Feb', projections: 35, actuals: 28 },
  { month: 'Mar', projections: 40, actuals: 35 },
  { month: 'Apr', projections: 45, actuals: 42 },
  { month: 'May', projections: 50, actuals: 48 },
  { month: 'Jun', projections: 55, actuals: 52 }
];

const salesData = [
  { name: 'Direct', value: 300.56, color: '#8884d8' },
  { name: 'Affiliate', value: 135.18, color: '#82ca9d' },
  { name: 'Sponsored', value: 154.02, color: '#ffc658' },
  { name: 'E-mail', value: 48.96, color: '#ff7c7c' }
];

const topProducts = [
  {
    key: '1',
    name: 'ASOS Ridley High Waist',
    price: '$79.49',
    quantity: 82,
    amount: '$6,518.18'
  },
  {
    key: '2',
    name: 'Marco Lightweight Shirt',
    price: '$128.50',
    quantity: 37,
    amount: '$4,754.50'
  },
  {
    key: '3',
    name: 'Half Sleeve Shirt',
    price: '$39.99',
    quantity: 64,
    amount: '$2,559.36'
  },
  {
    key: '4',
    name: 'Lightweight Jacket',
    price: '$20.00',
    quantity: 184,
    amount: '$3,680.00'
  },
  {
    key: '5',
    name: 'Marco Shoes',
    price: '$79.49',
    quantity: 64,
    amount: '$1,965.81'
  }
];

const locationData = [
  { location: 'New York', value: '72K' },
  { location: 'San Francisco', value: '39K' },
  { location: 'Sydney', value: '25K' },
  { location: 'Singapore', value: '61K' }
];

const activities = [
  {
    id: 1,
    user: 'You',
    action: 'have a bug that needs...',
    time: 'Just now',
    avatar: 'Y',
    color: '#1890ff'
  },
  {
    id: 2,
    user: 'New user registered',
    action: '',
    time: '59 minutes ago',
    avatar: <UserOutlined />,
    color: '#52c41a'
  },
  {
    id: 3,
    user: 'You',
    action: 'have a bug that needs...',
    time: '12 hours ago',
    avatar: 'Y',
    color: '#1890ff'
  },
  {
    id: 4,
    user: 'Andi Lane',
    action: 'subscribed to you',
    time: 'Today, 11:59 AM',
    avatar: 'A',
    color: '#722ed1'
  }
];

const contacts = [
  { name: 'Natali Craig', avatar: 'N', status: 'online' },
  { name: 'Drew Cano', avatar: 'D', status: 'online', color: '#ff4d4f' },
  { name: 'Orlando Diggs', avatar: 'O', status: 'online' },
  { name: 'Andi Lane', avatar: 'A', status: 'online' },
  { name: 'Kate Morrison', avatar: 'K', status: 'online' },
  { name: 'Koray Okumus', avatar: 'K', status: 'online' }
];

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerVisible, setMobileDrawerVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarCollapsed(true);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleTheme = (checked) => {
    setDarkMode(checked);
    document.documentElement.setAttribute('data-theme', checked ? 'dark' : 'light');
  };

  const StatCard = ({ title, value, change, changeType, icon, color }) => (
    <Card
      className={`stat-card ${darkMode ? 'dark' : 'light'}`}
      style={{
        background: darkMode ? '#1f1f1f' : '#ffffff',
        border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
        borderRadius: '12px',
        boxShadow: darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.1)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <Text style={{ 
            color: darkMode ? '#8c8c8c' : '#666',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            {title}
          </Text>
          <div style={{ marginTop: '8px' }}>
            <Title 
              level={2} 
              style={{ 
                margin: 0, 
                color: darkMode ? '#fff' : '#000',
                fontSize: '32px',
                fontWeight: '600'
              }}
            >
              {value}
            </Title>
            {change && (
              <div style={{ 
                marginTop: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                {changeType === 'up' ? 
                  <ArrowUpOutlined style={{ color: '#52c41a', fontSize: '12px' }} /> :
                  <ArrowDownOutlined style={{ color: '#ff4d4f', fontSize: '12px' }} />
                }
                <Text style={{ 
                  color: changeType === 'up' ? '#52c41a' : '#ff4d4f',
                  fontSize: '12px',
                  fontWeight: '500'
                }}>
                  {change}
                </Text>
              </div>
            )}
          </div>
        </div>
        {icon && (
          <div style={{
            width: '48px',
            height: '48px',
            background: color || '#1890ff',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            color: '#fff'
          }}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  );

  const sidebarItems = [
    { key: 'overview', icon: <HomeOutlined />, label: 'Overview' },
    { key: 'projects', icon: <ProjectOutlined />, label: 'Projects' },
    { key: 'ecommerce', icon: <ShoppingCartOutlined />, label: 'eCommerce' },
    { key: 'online-courses', icon: <BookOutlined />, label: 'Online Courses' },
    { key: 'user-profile', icon: <UserOutlined />, label: 'User Profile' },
    { key: 'account', icon: <TeamOutlined />, label: 'Account' },
    { key: 'corporate', icon: <PieChartOutlined />, label: 'Corporate' },
    { key: 'blog', icon: <FileTextOutlined />, label: 'Blog' },
    { key: 'social', icon: <ShareAltOutlined />, label: 'Social' }
  ];

  const productColumns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text) => (
        <Text style={{ color: darkMode ? '#fff' : '#000', fontWeight: '500' }}>
          {text}
        </Text>
      )
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (text) => (
        <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>
          {text}
        </Text>
      )
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (text) => (
        <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>
          {text}
        </Text>
      )
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (text) => (
        <Text style={{ color: darkMode ? '#fff' : '#000', fontWeight: '500' }}>
          {text}
        </Text>
      )
    }
  ];

  const SidebarContent = () => (
    <div style={{ 
      background: darkMode ? '#141414' : '#ffffff',
      height: '100vh',
      borderRight: darkMode ? '1px solid #333' : '1px solid #f0f0f0'
    }}>
      <div style={{
        padding: '24px 20px',
        borderBottom: darkMode ? '1px solid #333' : '1px solid #f0f0f0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Avatar 
            size={32} 
            style={{ 
              background: '#1890ff',
              fontSize: '14px',
              fontWeight: '600'
            }}
          >
            B
          </Avatar>
          {!sidebarCollapsed && (
            <Text style={{ 
              color: darkMode ? '#fff' : '#000',
              fontSize: '16px',
              fontWeight: '600'
            }}>
              ByeWind
            </Text>
          )}
        </div>
      </div>

      <div style={{ padding: '16px 0' }}>
        <div style={{ padding: '0 20px', marginBottom: '16px' }}>
          <Text style={{ 
            color: darkMode ? '#8c8c8c' : '#999',
            fontSize: '12px',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            {!sidebarCollapsed ? 'Favorites' : ''}
          </Text>
        </div>
        <div style={{ padding: '0 20px', marginBottom: '24px' }}>
          <div style={{
            padding: '8px 12px',
            background: darkMode ? '#1f1f1f' : '#f5f5f5',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer'
          }}>
            <HomeOutlined style={{ 
              color: darkMode ? '#1890ff' : '#1890ff',
              fontSize: '16px'
            }} />
            {!sidebarCollapsed && (
              <Text style={{ color: darkMode ? '#fff' : '#000' }}>
                Overview
              </Text>
            )}
          </div>
        </div>

        <div style={{ padding: '0 20px', marginBottom: '16px' }}>
          <Text style={{ 
            color: darkMode ? '#8c8c8c' : '#999',
            fontSize: '12px',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            {!sidebarCollapsed ? 'Recently' : ''}
          </Text>
        </div>
        <div style={{ padding: '0 20px', marginBottom: '24px' }}>
          <div style={{
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer'
          }}>
            <HomeOutlined style={{ 
              color: darkMode ? '#8c8c8c' : '#999',
              fontSize: '16px'
            }} />
            {!sidebarCollapsed && (
              <Text style={{ color: darkMode ? '#8c8c8c' : '#999' }}>
                Overview
              </Text>
            )}
          </div>
          <div style={{
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer'
          }}>
            <ProjectOutlined style={{ 
              color: darkMode ? '#8c8c8c' : '#999',
              fontSize: '16px'
            }} />
            {!sidebarCollapsed && (
              <Text style={{ color: darkMode ? '#8c8c8c' : '#999' }}>
                Projects
              </Text>
            )}
          </div>
        </div>

        <div style={{ padding: '0 20px', marginBottom: '16px' }}>
          <Text style={{ 
            color: darkMode ? '#8c8c8c' : '#999',
            fontSize: '12px',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            {!sidebarCollapsed ? 'Dashboards' : ''}
          </Text>
        </div>
        <div style={{ padding: '0 12px' }}>
          {sidebarItems.map((item) => (
            <div
              key={item.key}
              style={{
                padding: '8px 12px',
                margin: '2px 0',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                background: item.key === 'ecommerce' ? (darkMode ? '#1f1f1f' : '#f0f7ff') : 'transparent'
              }}
            >
              <span style={{ 
                color: item.key === 'ecommerce' ? '#1890ff' : (darkMode ? '#8c8c8c' : '#999'),
                fontSize: '16px'
              }}>
                {item.icon}
              </span>
              {!sidebarCollapsed && (
                <Text style={{ 
                  color: item.key === 'ecommerce' ? '#1890ff' : (darkMode ? '#8c8c8c' : '#999'),
                  fontWeight: item.key === 'ecommerce' ? '500' : '400'
                }}>
                  {item.label}
                </Text>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <Layout style={{ minHeight: '100vh', background: darkMode ? '#000' : '#f5f5f5' }}>
      {!isMobile ? (
        <Sider
          trigger={null}
          collapsible
          collapsed={sidebarCollapsed}
          width={280}
          collapsedWidth={80}
          style={{
            background: darkMode ? '#141414' : '#ffffff',
            borderRight: darkMode ? '1px solid #333' : '1px solid #f0f0f0'
          }}
        >
          <SidebarContent />
        </Sider>
      ) : (
        <Drawer
          title={null}
          placement="left"
          closable={false}
          onClose={() => setMobileDrawerVisible(false)}
          open={mobileDrawerVisible}
          width={280}
          bodyStyle={{ padding: 0 }}
        >
          <SidebarContent />
        </Drawer>
      )}

      <Layout>
        <Header
          style={{
            background: darkMode ? '#141414' : '#ffffff',
            borderBottom: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {isMobile && (
              <Button
                type="text"
                icon={<MenuOutlined />}
                onClick={() => setMobileDrawerVisible(true)}
                style={{ color: darkMode ? '#fff' : '#000' }}
              />
            )}
            {!isMobile && (
              <Button
                type="text"
                icon={<MenuOutlined />}
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                style={{ color: darkMode ? '#fff' : '#000' }}
              />
            )}
            <div>
              <Title level={4} style={{ margin: 0, color: darkMode ? '#fff' : '#000' }}>
                eCommerce
              </Title>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Search
              placeholder="Search"
              style={{ width: 200 }}
              size="middle"
            />
            <Switch
              checked={darkMode}
              onChange={toggleTheme}
              checkedChildren="🌙"
              unCheckedChildren="☀️"
            />
            <Badge count={5} size="small">
              <BellOutlined 
                style={{ 
                  fontSize: '18px', 
                  color: darkMode ? '#fff' : '#000',
                  cursor: 'pointer'
                }} 
              />
            </Badge>
          </div>
        </Header>

        <Layout style={{ background: darkMode ? '#000' : '#f5f5f5' }}>
          <Content style={{ margin: '24px', flex: 1 }}>
            <Row gutter={[24, 24]}>
              <Col xs={24} sm={12} lg={6}>
                <StatCard
                  title="Customers"
                  value="3,781"
                  change="+11.01%"
                  changeType="up"
                />
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <StatCard
                  title="Orders"
                  value="1,219"
                  change="-0.03%"
                  changeType="down"
                />
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <StatCard
                  title="Revenue"
                  value="$695"
                  change="+15.03%"
                  changeType="up"
                />
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <StatCard
                  title="Growth"
                  value="30.1%"
                  change="+6.08%"
                  changeType="up"
                />
              </Col>
            </Row>

            <Row gutter={[24, 24]} style={{ marginTop: '24px' }}>
              <Col xs={24} lg={8}>
                <Card
                  title="Projections vs Actuals"
                  style={{
                    background: darkMode ? '#141414' : '#ffffff',
                    border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
                    borderRadius: '12px'
                  }}
                  headStyle={{
                    background: darkMode ? '#141414' : '#ffffff',
                    color: darkMode ? '#fff' : '#000',
                    borderBottom: darkMode ? '1px solid #333' : '1px solid #f0f0f0'
                  }}
                  bodyStyle={{ padding: '20px' }}
                >
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={projectionsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#333' : '#f0f0f0'} />
                      <XAxis 
                        dataKey="month" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: darkMode ? '#8c8c8c' : '#666' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: darkMode ? '#8c8c8c' : '#666' }}
                      />
                      <Tooltip 
                        contentStyle={{
                          background: darkMode ? '#1f1f1f' : '#ffffff',
                          border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
                          borderRadius: '8px',
                          color: darkMode ? '#fff' : '#000'
                        }}
                      />
                      <Bar dataKey="projections" fill="#8884d8" radius={4} />
                      <Bar dataKey="actuals" fill="#82ca9d" radius={4} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              </Col>

              <Col xs={24} lg={16}>
                <Card
                  title={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Revenue</span>
                      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>
                          Current Week <span style={{ color: darkMode ? '#fff' : '#000', fontWeight: '600' }}>$58,211</span>
                        </Text>
                        <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>
                          Previous Week <span style={{ color: darkMode ? '#fff' : '#000', fontWeight: '600' }}>$68,768</span>
                        </Text>
                      </div>
                    </div>
                  }
                  style={{
                    background: darkMode ? '#141414' : '#ffffff',
                    border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
                    borderRadius: '12px'
                  }}
                  headStyle={{
                    background: darkMode ? '#141414' : '#ffffff',
                    color: darkMode ? '#fff' : '#000',
                    borderBottom: darkMode ? '1px solid #333' : '1px solid #f0f0f0'
                  }}
                  bodyStyle={{ padding: '20px' }}
                >
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#333' : '#f0f0f0'} />
                      <XAxis 
                        dataKey="month" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: darkMode ? '#8c8c8c' : '#666' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: darkMode ? '#8c8c8c' : '#666' }}
                      />
                      <Tooltip 
                        contentStyle={{
                          background: darkMode ? '#1f1f1f' : '#ffffff',
                          border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
                          borderRadius: '8px',
                          color: darkMode ? '#fff' : '#000'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="current" 
                        stroke="#1890ff" 
                        strokeWidth={3}
                        dot={{ fill: '#1890ff', strokeWidth: 2, r: 6 }}
                        activeDot={{ r: 8, stroke: '#1890ff', strokeWidth: 2, fill: '#ffffff' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="previous" 
                        stroke="#8c8c8c" 
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>
              </Col>
            </Row>

            <Row gutter={[24, 24]} style={{ marginTop: '24px' }}>
              <Col xs={24} lg={16}>
                <Row gutter={[24, 24]}>
                  <Col xs={24} xl={14}>
                    <Card
                      title="Top Selling Products"
                      style={{
                        background: darkMode ? '#141414' : '#ffffff',
                        border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
                        borderRadius: '12px'
                      }}
                      headStyle={{
                        background: darkMode ? '#141414' : '#ffffff',
                        color: darkMode ? '#fff' : '#000',
                        borderBottom: darkMode ? '1px solid #333' : '1px solid #f0f0f0'
                      }}
                      bodyStyle={{ padding: '0' }}
                    >
                      <Table
                        dataSource={topProducts}
                        columns={productColumns}
                        pagination={false}
                        size="middle"
                        style={{
                          background: darkMode ? '#141414' : '#ffffff'
                        }}
                      />
                    </Card>
                  </Col>
                  
                  <Col xs={24} xl={10}>
                    <Card
                      title="Total Sales"
                      style={{
                        background: darkMode ? '#141414' : '#ffffff',
                        border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
                        borderRadius: '12px'
                      }}
                      headStyle={{
                        background: darkMode ? '#141414' : '#ffffff',
                        color: darkMode ? '#fff' : '#000',
                        borderBottom: darkMode ? '1px solid #333' : '1px solid #f0f0f0'
                      }}
                    >
                      <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                          <Pie
                            data={salesData}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {salesData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{
                              background: darkMode ? '#1f1f1f' : '#ffffff',
                              border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
                              borderRadius: '8px',
                              color: darkMode ? '#fff' : '#000'
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      <div style={{ marginTop: '20px' }}>
                        {salesData.map((item, index) => (
                          <div key={index} style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center',
                            padding: '4px 0'
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <div style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: item.color
                              }} />
                              <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>
                                {item.name}
                              </Text>
                            </div>
                            <Text style={{ 
                              color: darkMode ? '#fff' : '#000',
                              fontWeight: '500'
                            }}>
                              ${item.value}
                            </Text>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </Col>
                </Row>

                <Card
                  title="Revenue by Location"
                  style={{
                    background: darkMode ? '#141414' : '#ffffff',
                    border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
                    borderRadius: '12px',
                    marginTop: '24px'
                  }}
                  headStyle={{
                    background: darkMode ? '#141414' : '#ffffff',
                    color: darkMode ? '#fff' : '#000',
                    borderBottom: darkMode ? '1px solid #333' : '1px solid #f0f0f0'
                  }}
                >
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    gap: '40px',
                    flexWrap: 'wrap'
                  }}>
                    <div style={{
                      width: '300px',
                      height: '200px',
                      background: darkMode ? '#1f1f1f' : '#f0f7ff',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative'
                    }}>
                      <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>
                        🗺️ World Map Visualization
                      </Text>
                      <div style={{
                        position: 'absolute',
                        top: '20px',
                        right: '20px',
                        width: '6px',
                        height: '6px',
                        background: '#1890ff',
                        borderRadius: '50%'
                      }} />
                      <div style={{
                        position: 'absolute',
                        bottom: '30px',
                        left: '40px',
                        width: '6px',
                        height: '6px',
                        background: '#52c41a',
                        borderRadius: '50%'
                      }} />
                      <div style={{
                        position: 'absolute',
                        bottom: '50px',
                        right: '60px',
                        width: '6px',
                        height: '6px',
                        background: '#faad14',
                        borderRadius: '50%'
                      }} />
                    </div>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      {locationData.map((item, index) => (
                        <div key={index} style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '12px 0',
                          borderBottom: index < locationData.length - 1 ? 
                            (darkMode ? '1px solid #333' : '1px solid #f0f0f0') : 'none'
                        }}>
                          <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>
                            {item.location}
                          </Text>
                          <Text style={{ 
                            color: darkMode ? '#fff' : '#000',
                            fontWeight: '600'
                          }}>
                            {item.value}
                          </Text>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </Col>

              <Col xs={24} lg={8}>
                <Card
                  title="Notifications"
                  style={{
                    background: darkMode ? '#141414' : '#ffffff',
                    border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
                    borderRadius: '12px',
                    marginBottom: '24px'
                  }}
                  headStyle={{
                    background: darkMode ? '#141414' : '#ffffff',
                    color: darkMode ? '#fff' : '#000',
                    borderBottom: darkMode ? '1px solid #333' : '1px solid #f0f0f0'
                  }}
                >
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{
                      padding: '12px',
                      background: darkMode ? '#1f1f1f' : '#fff2e8',
                      borderRadius: '8px',
                      borderLeft: '4px solid #fa8c16'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <Avatar size={24} style={{ background: '#fa8c16', fontSize: '12px' }}>
                          !
                        </Avatar>
                        <Text style={{ color: darkMode ? '#fff' : '#000', fontWeight: '500' }}>
                          You have a bug that needs...
                        </Text>
                      </div>
                      <Text style={{ color: darkMode ? '#8c8c8c' : '#666', fontSize: '12px' }}>
                        Just now
                      </Text>
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <div style={{
                      padding: '12px',
                      background: darkMode ? '#1f1f1f' : '#f6ffed',
                      borderRadius: '8px',
                      borderLeft: '4px solid #52c41a'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <Avatar size={24} style={{ background: '#52c41a' }}>
                          <UserOutlined style={{ fontSize: '12px' }} />
                        </Avatar>
                        <Text style={{ color: darkMode ? '#fff' : '#000', fontWeight: '500' }}>
                          New user registered
                        </Text>
                      </div>
                      <Text style={{ color: darkMode ? '#8c8c8c' : '#666', fontSize: '12px' }}>
                        59 minutes ago
                      </Text>
                    </div>
                  </div>

                  <Title level={5} style={{ 
                    color: darkMode ? '#fff' : '#000',
                    marginTop: '24px',
                    marginBottom: '16px'
                  }}>
                    Activities
                  </Title>

                  {activities.map((activity) => (
                    <div key={activity.id} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      marginBottom: '16px'
                    }}>
                      <Avatar 
                        size={32} 
                        style={{ 
                          background: activity.color,
                          fontSize: '14px'
                        }}
                      >
                        {activity.avatar}
                      </Avatar>
                      <div style={{ flex: 1 }}>
                        <div>
                          <Text style={{ color: darkMode ? '#fff' : '#000', fontWeight: '500' }}>
                            {activity.user}
                          </Text>
                          {activity.action && (
                            <Text style={{ color: darkMode ? '#8c8c8c' : '#666', marginLeft: '4px' }}>
                              {activity.action}
                            </Text>
                          )}
                        </div>
                        <Text style={{ color: darkMode ? '#8c8c8c' : '#666', fontSize: '12px' }}>
                          {activity.time}
                        </Text>
                      </div>
                    </div>
                  ))}
                </Card>

                <Card
                  title="Contacts"
                  style={{
                    background: darkMode ? '#141414' : '#ffffff',
                    border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
                    borderRadius: '12px'
                  }}
                  headStyle={{
                    background: darkMode ? '#141414' : '#ffffff',
                    color: darkMode ? '#fff' : '#000',
                    borderBottom: darkMode ? '1px solid #333' : '1px solid #f0f0f0'
                  }}
                >
                  {contacts.map((contact, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 0'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Badge dot status="success" offset={[-2, 24]}>
                          <Avatar 
                            size={32} 
                            style={{ 
                              background: contact.color || '#1890ff',
                              fontSize: '14px'
                            }}
                          >
                            {contact.avatar}
                          </Avatar>
                        </Badge>
                        <Text style={{ color: darkMode ? '#fff' : '#000' }}>
                          {contact.name}
                        </Text>
                      </div>
                      <Button type="text" size="small" icon={<MoreOutlined />} />
                    </div>
                  ))}
                </Card>
              </Col>
            </Row>
          </Content>
        </Layout>
      </Layout>

      <style jsx>{`
        :root {
          --primary-color: #1890ff;
          --success-color: #52c41a;
          --warning-color: #faad14;
          --error-color: #ff4d4f;
          --text-primary: #000000;
          --text-secondary: #666666;
          --text-tertiary: #8c8c8c;
          --bg-primary: #ffffff;
          --bg-secondary: #f5f5f5;
          --border-color: #f0f0f0;
        }

        [data-theme='dark'] {
          --text-primary: #ffffff;
          --text-secondary: #8c8c8c;
          --text-tertiary: #666666;
          --bg-primary: #141414;
          --bg-secondary: #000000;
          --border-color: #333333;
        }

        .stat-card {
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        }

        [data-theme='dark'] .stat-card:hover {
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
        }

        .ant-table-thead > tr > th {
          background: ${darkMode ? '#141414' : '#fafafa'} !important;
          color: ${darkMode ? '#fff' : '#000'} !important;
          border-bottom: ${darkMode ? '1px solid #333' : '1px solid #f0f0f0'} !important;
        }

        .ant-table-tbody > tr > td {
          background: ${darkMode ? '#141414' : '#ffffff'} !important;
          border-bottom: ${darkMode ? '1px solid #333' : '1px solid #f0f0f0'} !important;
        }

        .ant-table-tbody > tr:hover > td {
          background: ${darkMode ? '#1f1f1f' : '#fafafa'} !important;
        }

        @media (max-width: 768px) {
          .ant-col {
            margin-bottom: 16px;
          }
          
          .ant-card-head-title {
            font-size: 14px;
          }
        }
      `}</style>
    </Layout>
  );
};

export default Dashboard;