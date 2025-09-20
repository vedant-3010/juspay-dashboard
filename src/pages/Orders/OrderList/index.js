import React, { useState, useEffect } from 'react';
import {
  Card,
  Table,
  Input,
  Button,
  Space,
  Tag,
  Avatar,
  Dropdown,
  Menu,
  Pagination,
  Select,
  DatePicker,
  Row,
  Col,
  Typography,
  Badge,
  Tooltip
} from 'antd';
import {
  SearchOutlined,
  FilterOutlined,
  PlusOutlined,
  MoreOutlined,
  CalendarOutlined,
  UserOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined
} from '@ant-design/icons';

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;
const { Title } = Typography;

// Mock data for orders
const ordersData = [
  {
    key: '1',
    id: '#CM9801',
    user: 'Natali Craig',
    avatar: 'N',
    project: 'Landing Page',
    address: 'Meadow Lane Oakland',
    date: 'Just now',
    status: 'In Progress',
    statusColor: '#1890ff'
  },
  {
    key: '2',
    id: '#CM9802',
    user: 'Kate Morrison',
    avatar: 'K',
    project: 'CRM Admin pages',
    address: 'Larry San Francisco',
    date: 'A minute ago',
    status: 'Complete',
    statusColor: '#52c41a'
  },
  {
    key: '3',
    id: '#CM9803',
    user: 'Drew Cano',
    avatar: 'D',
    avatarColor: '#ff4d4f',
    project: 'Client Project',
    address: 'Bagwell Avenue Ocala',
    date: '1 hour ago',
    status: 'Pending',
    statusColor: '#faad14'
  },
  {
    key: '4',
    id: '#CM9804',
    user: 'Orlando Diggs',
    avatar: 'O',
    project: 'Admin Dashboard',
    address: 'Washburn Baton Rouge',
    date: 'Yesterday',
    status: 'Approved',
    statusColor: '#722ed1'
  },
  {
    key: '5',
    id: '#CM9805',
    user: 'Andi Lane',
    avatar: 'A',
    project: 'App Landing Page',
    address: 'Nest Lane Olivette',
    date: 'Feb 2, 2023',
    status: 'Rejected',
    statusColor: '#ff4d4f'
  },
  {
    key: '6',
    id: '#CM9801',
    user: 'Natali Craig',
    avatar: 'N',
    project: 'Landing Page',
    address: 'Meadow Lane Oakland',
    date: 'Just now',
    status: 'In Progress',
    statusColor: '#1890ff'
  },
  {
    key: '7',
    id: '#CM9802',
    user: 'Kate Morrison',
    avatar: 'K',
    project: 'CRM Admin pages',
    address: 'Larry San Francisco',
    date: 'A minute ago',
    status: 'Complete',
    statusColor: '#52c41a'
  },
  {
    key: '8',
    id: '#CM9803',
    user: 'Drew Cano',
    avatar: 'D',
    avatarColor: '#ff4d4f',
    project: 'Client Project',
    address: 'Bagwell Avenue Ocala',
    date: '1 hour ago',
    status: 'Pending',
    statusColor: '#faad14'
  },
  {
    key: '9',
    id: '#CM9804',
    user: 'Orlando Diggs',
    avatar: 'O',
    project: 'Admin Dashboard',
    address: 'Washburn Baton Rouge',
    date: 'Yesterday',
    status: 'Approved',
    statusColor: '#722ed1'
  },
  {
    key: '10',
    id: '#CM9805',
    user: 'Andi Lane',
    avatar: 'A',
    project: 'App Landing Page',
    address: 'Nest Lane Olivette',
    date: 'Feb 2, 2023',
    status: 'Rejected',
    statusColor: '#ff4d4f'
  }
];

const OrderList = ({ darkMode = false }) => {
  const [filteredData, setFilteredData] = useState(ordersData);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState({ field: null, direction: null });

  // Simulate API call
  const fetchOrders = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Filter and search functionality
  useEffect(() => {
    let filtered = ordersData;

    // Apply search filter
    if (searchText) {
      filtered = filtered.filter(item =>
        item.user.toLowerCase().includes(searchText.toLowerCase()) ||
        item.id.toLowerCase().includes(searchText.toLowerCase()) ||
        item.project.toLowerCase().includes(searchText.toLowerCase()) ||
        item.address.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(item => 
        item.status.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    // Apply sorting
    if (sortOrder.field) {
      filtered.sort((a, b) => {
        const aVal = a[sortOrder.field];
        const bVal = b[sortOrder.field];
        
        if (sortOrder.direction === 'asc') {
          return aVal > bVal ? 1 : -1;
        } else {
          return aVal < bVal ? 1 : -1;
        }
      });
    }

    setFilteredData(filtered);
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchText, statusFilter, sortOrder]);

  const handleSearch = (value) => {
    setSearchText(value);
  };

  const handleStatusFilter = (value) => {
    setStatusFilter(value);
  };

  const handleSort = (field) => {
    setSortOrder(prev => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: (selectedRowKeys) => {
      setSelectedRowKeys(selectedRowKeys);
    },
    getCheckboxProps: (record) => ({
      disabled: record.status === 'Rejected',
    }),
  };

  const actionMenu = (record) => (
    <Menu>
      <Menu.Item key="view" icon={<EyeOutlined />}>
        View Details
      </Menu.Item>
      <Menu.Item key="edit" icon={<EditOutlined />}>
        Edit Order
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="delete" icon={<DeleteOutlined />} danger>
        Delete Order
      </Menu.Item>
    </Menu>
  );

  const columns = [
    {
      title: 'Order ID',
      dataIndex: 'id',
      key: 'id',
      width: 120,
      sorter: true,
      render: (text) => (
        <Text style={{ 
          color: darkMode ? '#1890ff' : '#1890ff',
          fontWeight: '600',
          cursor: 'pointer'
        }}>
          {text}
        </Text>
      )
    },
    {
      title: 'User',
      dataIndex: 'user',
      key: 'user',
      width: 200,
      sorter: true,
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Avatar 
            size={32} 
            style={{ 
              background: record.avatarColor || '#1890ff',
              fontSize: '14px',
              fontWeight: '600'
            }}
          >
            {record.avatar}
          </Avatar>
          <Text style={{ 
            color: darkMode ? '#fff' : '#000',
            fontWeight: '500'
          }}>
            {text}
          </Text>
        </div>
      )
    },
    {
      title: 'Project',
      dataIndex: 'project',
      key: 'project',
      width: 180,
      sorter: true,
      render: (text) => (
        <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>
          {text}
        </Text>
      )
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
      width: 200,
      sorter: true,
      render: (text) => (
        <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>
          {text}
        </Text>
      )
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      width: 150,
      sorter: true,
      render: (text) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CalendarOutlined style={{ color: darkMode ? '#8c8c8c' : '#999' }} />
          <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>
            {text}
          </Text>
        </div>
      )
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      filters: [
        { text: 'In Progress', value: 'In Progress' },
        { text: 'Complete', value: 'Complete' },
        { text: 'Pending', value: 'Pending' },
        { text: 'Approved', value: 'Approved' },
        { text: 'Rejected', value: 'Rejected' },
      ],
      render: (text, record) => {
        let color = record.statusColor;
        let bgColor = darkMode ? 
          `${color}20` : 
          `${color}15`;
        
        return (
          <Tag 
            style={{ 
              color: color,
              background: bgColor,
              border: `1px solid ${color}30`,
              borderRadius: '6px',
              padding: '4px 8px',
              fontWeight: '500'
            }}
          >
            <Badge 
              color={color} 
              size="small" 
              style={{ marginRight: '6px' }} 
            />
            {text}
          </Tag>
        );
      }
    },
    {
      title: '',
      key: 'action',
      width: 50,
      render: (_, record) => (
        <Dropdown overlay={actionMenu(record)} trigger={['click']} placement="bottomRight">
          <Button 
            type="text" 
            icon={<MoreOutlined />}
            style={{ color: darkMode ? '#8c8c8c' : '#666' }}
          />
        </Dropdown>
      )
    }
  ];

  const paginatedData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div style={{ padding: '24px', background: darkMode ? '#000' : '#f5f5f5', minHeight: '100vh' }}>
      <Card
        style={{
          background: darkMode ? '#141414' : '#ffffff',
          border: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
          borderRadius: '12px',
          boxShadow: darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.1)'
        }}
        bodyStyle={{ padding: 0 }}
      >
        {/* Header */}
        <div style={{ 
          padding: '24px 24px 0 24px',
          borderBottom: darkMode ? '1px solid #333' : '1px solid #f0f0f0'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '24px'
          }}>
            <Title 
              level={3} 
              style={{ 
                margin: 0, 
                color: darkMode ? '#fff' : '#000',
                fontWeight: '600'
              }}
            >
              Order List
            </Title>
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              style={{ borderRadius: '8px' }}
            >
              Add Order
            </Button>
          </div>

          {/* Filters and Search */}
          <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
            <Col xs={24} sm={12} lg={8}>
              <Search
                placeholder="Search orders..."
                allowClear
                onSearch={handleSearch}
                onChange={(e) => handleSearch(e.target.value)}
                style={{ width: '100%' }}
                size="large"
              />
            </Col>
            <Col xs={24} sm={12} lg={4}>
              <Select
                placeholder="Status"
                style={{ width: '100%' }}
                size="large"
                value={statusFilter}
                onChange={handleStatusFilter}
                allowClear
              >
                <Option value="all">All Status</Option>
                <Option value="In Progress">In Progress</Option>
                <Option value="Complete">Complete</Option>
                <Option value="Pending">Pending</Option>
                <Option value="Approved">Approved</Option>
                <Option value="Rejected">Rejected</Option>
              </Select>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <RangePicker 
                style={{ width: '100%' }}
                size="large"
                placeholder={['Start Date', 'End Date']}
              />
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
                <Button 
                  icon={<FilterOutlined />}
                  style={{ 
                    color: darkMode ? '#8c8c8c' : '#666',
                    border: darkMode ? '1px solid #333' : '1px solid #d9d9d9'
                  }}
                >
                  Filter
                </Button>
                <Dropdown
                  overlay={
                    <Menu>
                      <Menu.Item key="export-csv">Export as CSV</Menu.Item>
                      <Menu.Item key="export-excel">Export as Excel</Menu.Item>
                      <Menu.Item key="export-pdf">Export as PDF</Menu.Item>
                    </Menu>
                  }
                >
                  <Button style={{ 
                    color: darkMode ? '#8c8c8c' : '#666',
                    border: darkMode ? '1px solid #333' : '1px solid #d9d9d9'
                  }}>
                    Export
                  </Button>
                </Dropdown>
              </Space>
            </Col>
          </Row>
        </div>

        {/* Table */}
        <div style={{ padding: '0 24px' }}>
          <Table
            rowSelection={rowSelection}
            columns={columns}
            dataSource={paginatedData}
            pagination={false}
            loading={loading}
            size="middle"
            scroll={{ x: 800 }}
            style={{
              background: darkMode ? '#141414' : '#ffffff'
            }}
            className={`custom-table ${darkMode ? 'dark' : 'light'}`}
          />
        </div>

        {/* Pagination */}
        <div style={{ 
          padding: '24px',
          borderTop: darkMode ? '1px solid #333' : '1px solid #f0f0f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>
              Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length} entries
            </Text>
            <Select
              size="small"
              value={pageSize}
              onChange={(value) => {
                setPageSize(value);
                setCurrentPage(1);
              }}
              style={{ width: 80 }}
            >
              <Option value={5}>5</Option>
              <Option value={10}>10</Option>
              <Option value={20}>20</Option>
              <Option value={50}>50</Option>
            </Select>
            <Text style={{ color: darkMode ? '#8c8c8c' : '#666' }}>per page</Text>
          </div>

          <Pagination
            current={currentPage}
            total={filteredData.length}
            pageSize={pageSize}
            onChange={(page) => setCurrentPage(page)}
            showSizeChanger={false}
            showQuickJumper
            size="default"
            style={{
              '& .ant-pagination-item-active': {
                background: '#1890ff',
                borderColor: '#1890ff'
              }
            }}
          />
        </div>
      </Card>

      <style jsx>{`
        .custom-table.dark .ant-table-thead > tr > th {
          background: #1f1f1f !important;
          color: #fff !important;
          border-bottom: 1px solid #333 !important;
          font-weight: 600;
        }

        .custom-table.dark .ant-table-tbody > tr > td {
          background: #141414 !important;
          border-bottom: 1px solid #333 !important;
          color: #fff;
        }

        .custom-table.dark .ant-table-tbody > tr:hover > td {
          background: #1f1f1f !important;
        }

        .custom-table.dark .ant-table-row-selected > td {
          background: #1f1f1f !important;
        }

        .custom-table.light .ant-table-thead > tr > th {
          background: #fafafa !important;
          color: #000 !important;
          border-bottom: 1px solid #f0f0f0 !important;
          font-weight: 600;
        }

        .custom-table.light .ant-table-tbody > tr > td {
          background: #ffffff !important;
          border-bottom: 1px solid #f0f0f0 !important;
        }

        .custom-table.light .ant-table-tbody > tr:hover > td {
          background: #fafafa !important;
        }

        .custom-table.light .ant-table-row-selected > td {
          background: #e6f7ff !important;
        }

        .ant-table-selection-column .ant-checkbox-wrapper {
          margin-left: 4px;
        }

        .ant-table-thead .ant-table-selection-column .ant-checkbox-wrapper {
          margin-left: 8px;
        }

        .ant-pagination-item {
          border-radius: 6px;
        }

        .ant-pagination-item-active {
          background: #1890ff;
          border-color: #1890ff;
        }

        .ant-pagination-item-active a {
          color: #fff;
        }

        .ant-select-dropdown {
          background: ${darkMode ? '#1f1f1f' : '#ffffff'};
          border: ${darkMode ? '1px solid #333' : '1px solid #d9d9d9'};
        }

        .ant-select-dropdown .ant-select-item {
          color: ${darkMode ? '#fff' : '#000'};
        }

        .ant-select-dropdown .ant-select-item-option-selected {
          background: ${darkMode ? '#333' : '#e6f7ff'};
        }

        .ant-select-dropdown .ant-select-item:hover {
          background: ${darkMode ? '#333' : '#f5f5f5'};
        }

        @media (max-width: 768px) {
          .ant-table-scroll {
            overflow-x: auto;
          }
          
          .ant-table-thead > tr > th,
          .ant-table-tbody > tr > td {
            padding: 12px 8px;
            font-size: 12px;
          }

          .ant-pagination {
            text-align: center;
            margin-top: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default OrderList;