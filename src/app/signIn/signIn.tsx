'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Form, Input, Button, Typography, Divider, Radio, message } from 'antd';
import { UserOutlined, LockOutlined, CrownOutlined, TeamOutlined } from '@ant-design/icons';
import logo from '../../../img/logo.png';
import SignPopUp from './signPopUp';
import LanguageSelector from '../../components/LanguageSelector';
import { validateLogin } from './loginData';

const { Title, Text, Link: AntLink } = Typography;

interface SignInFormData {
  phoneNumber: string;
  password: string;
  userType: 'admin' | 'user';
}

export default function SignIn() {
  const [form] = Form.useForm();
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onFinish = async (values: SignInFormData) => {
    setLoading(true);
    console.log('Form submitted:', values);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = validateLogin(values.phoneNumber, values.password, values.userType);
    
    if (user) {
      message.success('Амжилттай нэвтэрлээ!');
      
      localStorage.setItem('currentUser', JSON.stringify(user));
    
      setTimeout(() => {
        if (values.userType === 'admin') {
          router.push('/admin/dashboard');
        } else {
          router.push('/dashboard');
        }
      }, 1500);
    } else {
      message.error('Нэр эсвэл нууц үг буруу байна!');
      setLoading(false);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Form validation failed:', errorInfo);
  };

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4 overflow-hidden">
      <div className="w-full max-w-6xl flex items-center justify-between">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 relative">
          {/* Language Selector */}
          <div className="absolute top-4 left-4">
            <LanguageSelector />
          </div>
          
          <div className="text-center mb-8">
            {/* Logo section */}
            <div className="mx-auto w-24 h-24 flex items-center justify-center mb-6">
              <Image
                src={logo}
                alt="Logo"
                width={100}
                height={100}
                className="object-contain"
              />
            </div>
            <Text type="secondary" className="text-sm">
              Өөрийн мэдээллээ оруулна уу
            </Text>
          </div>

          <Form
            form={form}
            name="signin"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            layout="vertical"
            size="large"
            initialValues={{ userType: 'user' }}
          >
            {/* User Type Selection */}
            <Form.Item
              name="userType"
              rules={[
                {
                  required: true,
                  message: 'Хэрэглэгчийн төрлөө сонгоно уу!',
                },
              ]}
            >
              <Radio.Group className="w-full">
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <Radio.Button 
                    value="user" 
                    className="h-12 flex items-center justify-center rounded-lg border-2 hover:border-blue-300"
                  >
                    <div className="flex items-center gap-2">
                      <TeamOutlined />
                      <span>Хэрэглэгч</span>
                    </div>
                  </Radio.Button>
                  <Radio.Button 
                    value="admin" 
                    className="h-12 flex items-center justify-center rounded-lg border-2 hover:border-blue-300"
                  >
                    <div className="flex items-center gap-2">
                      <CrownOutlined />
                      <span>Админ</span>
                    </div>
                  </Radio.Button>
                </div>
              </Radio.Group>
            </Form.Item>

            {/* Phone Number Input */}
            <Form.Item
              name="phoneNumber"
              rules={[
                {
                  required: true,
                  message: 'Утасны дугаараа оруулна уу!',
                },
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Нэртрэх нэр"
                className="rounded-lg"
              />
            </Form.Item>

            {/* Password Input */}
            <Form.Item
              name="password"
              rules={[
                {
                  required: true,
                  message: 'Нууц үгээ оруулна уу!',
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Нууц үг"
                className="rounded-lg"
              />
            </Form.Item>
            {/* Submit Button */}
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="w-full h-12 rounded-lg bg-blue-600 hover:bg-blue-700 border-none text-base font-medium"
              >
                Үргэлжлүүлэх
              </Button>
            </Form.Item>
          </Form>
          <Divider plain>
            <Text type="secondary" className="text-sm">
              Эсвэл
            </Text>
          </Divider>
          {/* Register Button */}
          <Link href="/register">
            <Button
              type="default"
              className="w-full h-12 rounded-lg mb-4 text-base font-medium"
            >
              Бүртгүүлэх
            </Button>
          </Link>
          <div className="text-center">
            <AntLink 
              href="#" 
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              onClick={handleForgotPassword}
            >
              Нэвтрэх чадахгүй байна уу?
            </AntLink>
          </div>
        </div>

        {/* Right side panel */}
        <div className="hidden lg:flex lg:w-1/2 lg:ml-12">
          <div className="bg-blue-600 rounded-2xl p-12 text-white relative overflow-hidden">
            <div className="relative z-10">
              <Title level={2} className="text-white mb-6 leading-tight">
                Энд зарын чанартай<br />
                мэдээлэл байршин
              </Title>
              
              {/* Decorative dots */}
              <div className="flex space-x-2 mt-12">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <div className="w-3 h-3 bg-white/50 rounded-full"></div>
                <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                <div className="w-3 h-3 bg-white/20 rounded-full"></div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-8 -translate-x-8"></div>
          </div>
        </div>
        <SignPopUp visible={showPopup} onClose={handleClosePopup} />
      </div>
    </div>
  );
}
