'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Form, Input, Button, Typography, Divider } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import logo from '../../../img/logo.png';

const { Title, Text } = Typography;

interface RegisterFormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
}

export default function Register() {
  const [form] = Form.useForm();

  const onFinish = (values: RegisterFormData) => {
    console.log('Register form submitted:', values);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Form validation failed:', errorInfo);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4 overflow-hidden">
      <div className="w-full max-w-6xl flex items-center justify-between">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="mx-auto w-24 h-24 flex items-center justify-center mb-6">
              <Image
                src={logo}
                alt="Logo"
                width={80}
                height={80}
                className="object-contain drop-shadow-md"
              />
            </div>
            <Text type="secondary" className="text-sm">
              Шинэ хэрэглэгчийн бүртгэл үүсгэх
            </Text>
          </div>

          <Form
            form={form}
            name="register"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            layout="vertical"
            size="large"
          >
            <Form.Item
              name="fullName"
              rules={[
                {
                  required: true,
                  message: 'Нэртээ оруулна уу!',
                },
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Нэртрэх нэр"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item
              name="email"
              rules={[
                {
                  required: true,
                  message: 'И-мэйл хаягаа оруулна уу!',
                },
                {
                  type: 'email',
                  message: 'Зөв и-мэйл хаяг оруулна уу!',
                },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="email оруулна уу"
                className="rounded-lg"
              />
            </Form.Item>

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
                prefix={<LockOutlined />}
                placeholder="Нууц үг"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              rules={[
                {
                  required: true,
                  message: 'Нууц үгээ давтан оруулна уу!',
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Нууц үг давтах"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                className="w-full h-12 rounded-lg bg-blue-600 hover:bg-blue-700 border-none text-base font-medium"
              >
                Бүртгүүлэх
              </Button>
            </Form.Item>
          </Form>

          {/* Back to Sign In */}
          <div className="text-center">
            <Text type="secondary" className="text-sm">
              Аль хэдийн бүртгэлтэй юу?{' '}
            </Text>
            <Link href="/signIn" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Нэвтрэх
            </Link>
          </div>
        </div>

        <div className="hidden lg:flex lg:w-1/2 lg:ml-12">
          <div className="bg-blue-600 rounded-2xl p-12 text-white relative overflow-hidden">
            <div className="relative z-10">
              <Title level={2} className="text-white mb-6 leading-tight">
                Энд зарын чанартай<br />
                мэдээлэл байршин
              </Title>
            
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
      </div>
    </div>
  );
}
