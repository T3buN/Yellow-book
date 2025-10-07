'use client';

import React, { useState, useEffect } from 'react';
import { Input, Button, Card, Rate, Avatar, Typography, Row, Col, Tag, message, Spin } from 'antd';
import { SearchOutlined, UserOutlined, HeartOutlined } from '@ant-design/icons';
import axios from 'axios';
import { YellowBookEntry } from '../../../libs/contract/src/schemas';

const { Title, Text } = Typography;

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');
  const [businesses, setBusinesses] = useState<YellowBookEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBusinesses = async (search?: string, category?: string) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category) params.append('category', category);
      
      const response = await axios.get(`/api/yellow-books?${params.toString()}`);
      
      if (response.data.success) {
        setBusinesses(response.data.data);
      } else {
        message.error('Failed to fetch businesses');
      }
    } catch (error) {
      console.error('Error fetching businesses:', error);
      message.error('Failed to fetch businesses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const handleSearch = () => {
    fetchBusinesses(searchTerm);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Title level={3} className="text-red-500 m-0">
              Yellow Book Mongolia
            </Title>
            <div className="flex items-center gap-4">
              <Button type="text" icon={<HeartOutlined />}>
                Saved
              </Button>
              <Avatar icon={<UserOutlined />} />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-red-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Title level={1} className="text-white mb-8">
            Танд хамгийн ойр байгаа үйлчилгээг олоорой
          </Title>
          <div className="max-w-2xl mx-auto">
            <Row gutter={16}>
              <Col span={12}>
                <Input
                  size="large"
                  placeholder="Ресторан, кафе, үйлчилгээ..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="rounded-lg"
                  onPressEnter={handleSearch}
                />
              </Col>
              <Col span={8}>
                <Input
                  size="large"
                  placeholder="Байршил"
                  value={locationTerm}
                  onChange={(e) => setLocationTerm(e.target.value)}
                  className="rounded-lg"
                />
              </Col>
              <Col span={4}>
                <Button
                  type="primary"
                  size="large"
                  icon={<SearchOutlined />}
                  className="w-full bg-red-600 hover:bg-red-700 border-red-600 rounded-lg"
                  onClick={handleSearch}
                  loading={loading}
                >
                  Хайх
                </Button>
              </Col>
            </Row>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Title level={2}>Танд санал болгож буй газрууд</Title>
          <Text type="secondary">
            {businesses.length} үр дүн олдлоо
          </Text>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <Spin size="large" />
          </div>
        ) : (
          <Row gutter={[24, 24]}>
            {businesses.map((business) => (
              <Col xs={24} sm={12} lg={8} key={business.id}>
                <Card
                  hoverable
                  className="h-full"
                  cover={
                    <div className="h-48 bg-gray-200 flex items-center justify-center">
                      <Text type="secondary">Business Image</Text>
                    </div>
                  }
                  actions={[
                    <Button type="text" key="call">Залгах</Button>,
                    <Button type="text" key="direction">Чиглэл</Button>,
                    <Button type="text" key="save" icon={<HeartOutlined />}>Save</Button>
                  ]}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <Title level={4} className="m-0">
                        {business.name}
                      </Title>
                      <Text type="secondary" className="text-sm">
                        {business.distance}
                      </Text>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Rate disabled defaultValue={business.rating} className="text-sm" />
                      <Text className="text-sm">
                        {business.rating} ({business.reviewCount} үнэлгээ)
                      </Text>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Text type="secondary">{business.category}</Text>
                      <Text>•</Text>
                      <Text>{business.priceRange}</Text>
                    </div>
                    
                    <Text type="secondary" className="text-sm">
                      {business.address}
                    </Text>

                    {business.description && (
                      <Text className="text-sm line-clamp-2">
                        {business.description}
                      </Text>
                    )}
                    
                    <div className="flex flex-wrap gap-1 mt-2">
                      {business.tags?.map((tag, index) => (
                        <Tag key={index} className="text-xs">
                          {tag}
                        </Tag>
                      ))}
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </div>
  );
}