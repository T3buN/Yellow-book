'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Layout, Menu, Typography, Input, Button, Avatar } from 'antd';
import {
  HomeOutlined,
  BuildOutlined,
  MedicineBoxOutlined,
  ShopOutlined,
  CarOutlined,
  BankOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  BookOutlined,
  TeamOutlined,
  UserOutlined,
  SettingOutlined,
  QuestionCircleOutlined,
  LogoutOutlined,
  SearchOutlined,
  MenuOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import logo from '../../img/logo.png';

const { Sider, Content } = Layout;
const { Title, Text } = Typography;

interface SidebarProps {
  children?: React.ReactNode;
}

export default function Sidebar({ children }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    // Handle logout logic here (clear tokens, etc.)
    console.log('Logging out...');
    // Redirect to sign-in page
    router.push('/signIn');
  };

  const handleMenuClick = (e: any) => {
    if (e.key === 'logout') {
      handleLogout();
    }
    // Handle other menu items as needed
  };

  const menuItems = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: 'Нүүр хуудас',
    },
    {
      key: 'government',
      icon: <BankOutlined />,
      label: 'Засгийн газар',
      className: 'ant-menu-item-selected bg-yellow-50 text-yellow-600',
    },
    {
      key: 'business',
      icon: <ShopOutlined />,
      label: 'Бизнес үйлчилгээ',
    },
    {
      key: 'healthcare',
      icon: <MedicineBoxOutlined />,
      label: 'Эрүүл мэнд',
    },
    {
      key: 'education',
      icon: <BookOutlined />,
      label: 'Боловсрол',
    },
    {
      key: 'transport',
      icon: <CarOutlined />,
      label: 'Тээвэр зорчигч',
    },
    {
      key: 'emergency',
      icon: <PhoneOutlined />,
      label: 'Яаралтай тусламж',
    },
    {
      key: 'construction',
      icon: <BuildOutlined />,
      label: 'Барилга засвар',
    },
    {
      key: 'directory',
      icon: <FileTextOutlined />,
      label: 'Лавлах',
    },
  ];

  const bottomMenuItems = [
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
    {
      key: 'help',
      icon: <QuestionCircleOutlined />,
      label: 'Help Center',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout Account',
      className: 'text-red-500 hover:text-red-600',
    },
  ];

  return (
    <Layout className="min-h-screen">
      {/* Mobile Header */}
      <div className="lg:hidden bg-gray-800 text-white p-4 flex items-center justify-between">
        <Button
          type="text"
          icon={<MenuOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          className="text-white"
        />
                                  <Title level={4} className="text-white mb-0">
          ШАР НОМ
        </Title>
        <div></div>
      </div>

      <Layout>
        {/* Sidebar */}
        <Sider
          width={280}
          collapsed={collapsed}
          onCollapse={setCollapsed}
          className="bg-white shadow-lg"
          breakpoint="lg"
          collapsedWidth={0}
          style={{
            position: 'fixed',
            height: '100vh',
            left: 0,
            top: 0,
            zIndex: 100,
          }}
        >
          <div className="p-6">
            <div className="flex items-center mb-8">
              <div className="w-10 h-10 flex items-center justify-center mr-3">
                <Image
                  src={logo}
                  alt="Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
                            {!collapsed && (
                <Text className="font-semibold text-gray-800 text-base">ШАР НОМ</Text>
              )}
            </div>

            {!collapsed && (
              <div className="mb-6">
                <Input
                                    placeholder="Албан газар хайх..."
                  prefix={<SearchOutlined className="text-gray-400" />}
                  className="rounded-lg border-gray-200"
                  size="middle"
                />
              </div>
            )}
          </div>

          <div className="flex-1 px-4">
            <Menu
              mode="vertical"
              defaultSelectedKeys={['government']}
              className="border-none bg-transparent"
              items={menuItems.map(item => ({
                ...item,
                className: item.key === 'government' 
                  ? 'mb-2 rounded-lg bg-yellow-50 text-yellow-600' 
                  : 'mb-2 rounded-lg hover:bg-gray-50',
              }))}
            />
          </div>

          <div className="px-4 pb-6">
            <Menu
              mode="vertical"
              className="border-none bg-transparent"
              onClick={handleMenuClick}
              items={bottomMenuItems.map(item => ({
                ...item,
                className: `mb-2 rounded-lg hover:bg-gray-50 ${item.className || ''}`,
              }))}
            />
          </div>
        </Sider>

        <Layout style={{ marginLeft: collapsed ? 0 : 280 }}>
          <Content className="bg-gray-50 min-h-screen">
            <div className="bg-white shadow-sm p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <Title level={3} className="mb-2">
                    Засгийн газрын лавлах
                  </Title>
                  <Text type="secondary">ШАР НОМ - Албан ёсны лавлах</Text>
                </div>
                <Avatar size="large" icon={<UserOutlined />} />
              </div>
            </div>

            {/* Main Content */}
            <div className="p-6">
              {children || (
                <div className="bg-white rounded-lg p-8 text-center">
                  <div className="mb-6">
                    <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <div className="text-yellow-600 text-2xl">📞</div>
                    </div>
                    <Title level={4} className="mb-2">
                      Албан газрын утас, хаяг<br />
                      мэдээлэл авах
                    </Title>
                    <Text type="secondary" className="block mb-6">
                      Засгийн газар, яам, агентлаг болон<br />
                      бусад төрийн байгууллагуудын<br />
                      холбоо барих мэдээлэл.
                    </Text>
                    <Button type="primary" size="large" className="bg-yellow-600 hover:bg-yellow-700">
                      Лавлах үзэх
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
}
