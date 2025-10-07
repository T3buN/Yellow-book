'use client';

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Typography, Space, Tag, Rate, Modal, Form, Input, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { YellowBookEntry } from '../../../../libs/contract/src/schemas';
import axios from 'axios';

const { Title, Text } = Typography;

export default function AdminDashboard() {
  const [businesses, setBusinesses] = useState<YellowBookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingBusiness, setEditingBusiness] = useState<YellowBookEntry | null>(null);
  const [form] = Form.useForm();

  const fetchBusinesses = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/yellow-books');
      if (response.data.success) {
        setBusinesses(response.data.data);
      }
    } catch (error) {
      message.error('Failed to fetch businesses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const columns = [
    {
      title: 'Нэр',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <Text strong>{text}</Text>,
    },
    {
      title: 'Төрөл',
      dataIndex: 'category',
      key: 'category',
      render: (category: string) => <Tag color="blue">{category}</Tag>,
    },
    {
      title: 'Үнэлгээ',
      dataIndex: 'rating',
      key: 'rating',
      render: (rating: number) => <Rate disabled defaultValue={rating} />,
    },
    {
      title: 'Үнийн хүрээ',
      dataIndex: 'priceRange',
      key: 'priceRange',
    },
    {
      title: 'Утас',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Үйлдэл',
      key: 'action',
      render: (record: YellowBookEntry) => (
        <Space size="middle">
          <Button icon={<EyeOutlined />} size="small">Үзэх</Button>
          <Button icon={<EditOutlined />} size="small" onClick={() => handleEdit(record)}>
            Засах
          </Button>
          <Button 
            icon={<DeleteOutlined />} 
            size="small" 
            danger 
            onClick={() => handleDelete(record.id!)}
          >
            Устгах
          </Button>
        </Space>
      ),
    },
  ];

  const handleEdit = (business: YellowBookEntry) => {
    setEditingBusiness(business);
    form.setFieldsValue(business);
    setModalVisible(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Устгах уу?',
      content: 'Энэ бизнесийг устгахдаа итгэлтэй байна уу?',
      okText: 'Тийм',
      cancelText: 'Үгүй',
      onOk: () => {
        // Implement delete functionality
        message.success('Бизнес амжилттай устгагдлаа');
        fetchBusinesses();
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <Title level={2}>Админ хяналтын самбар</Title>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingBusiness(null);
              form.resetFields();
              setModalVisible(true);
            }}
          >
            Шинэ бизнес нэмэх
          </Button>
        </div>

        <Card>
          <Table
            columns={columns}
            dataSource={businesses}
            loading={loading}
            rowKey="id"
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
            }}
          />
        </Card>

        <Modal
          title={editingBusiness ? 'Бизнес засах' : 'Шинэ бизнес нэмэх'}
          open={modalVisible}
          onCancel={() => setModalVisible(false)}
          onOk={() => form.submit()}
          width={600}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={(values) => {
              // Implement save functionality
              message.success('Бизнес амжилттай хадгалагдлаа');
              setModalVisible(false);
              fetchBusinesses();
            }}
          >
            <Form.Item
              name="name"
              label="Бизнесийн нэр"
              rules={[{ required: true, message: 'Нэрээ оруулна уу' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="category"
              label="Төрөл"
              rules={[{ required: true, message: 'Төрлөө оруулна уу' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="address"
              label="Хаяг"
              rules={[{ required: true, message: 'Хаягаа оруулна уу' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="phone"
              label="Утасны дугаар"
              rules={[{ required: true, message: 'Утасны дугаараа оруулна уу' }]}
            >
              <Input />
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </div>
  );
}
