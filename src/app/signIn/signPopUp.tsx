'use client';

import React from 'react';
import { Modal, Button, Typography } from 'antd';
import { LockOutlined, UserOutlined, CloseOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

interface SignPopUpProps {
    visible: boolean;
    onClose: () => void;
}

export default function SignPopUp({ visible, onClose }: SignPopUpProps) {
    const handlePasswordReset = () => {
        console.log('Password reset selected');
        onClose();
    };

    const handleUsernameRecovery = () => {
        console.log('Username recovery selected');
        onClose();
    };

    return (
        <Modal
            open={visible}
            onCancel={onClose}
            footer={null}
            centered
            width={400}
            maskClosable={true}
            closable={true}
            closeIcon={<CloseOutlined className="text-gray-400 hover:text-gray-600" />}
        >
            <div className="p-6 relative">
                <div className="text-center mb-6 pr-8">
                    <Title level={4} className="mb-3 text-gray-800">
                        Нэвтрэх чадахгүй байна уу?
                    </Title>
                    <Text type="secondary" className="text-sm leading-relaxed">
                        Та нууц үг эсвэл нэвтрэх эрхээ мартсан<br /> бол
                        доорooс сонгон сэргээгээрэй.
                    </Text>
                </div>
                <div className="space-y-3">
                    <Button
                        type="default"
                        size="large"
                        className="w-full h-12 flex items-center px-4 text-left border border-gray-200 hover:border-blue-300 hover:bg-blue-50 rounded-lg"
                        onClick={handlePasswordReset}
                    >
                        <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center mr-3">
                            <LockOutlined className="text-white text-sm" />
                        </div>
                        <span className="text-gray-800 font-medium">Нууц үг сэргээх</span>
                        <span className="text-gray-400 ml-auto">›</span>
                    </Button>
                    <Button
                        type="default"
                        size="large"
                        className="w-full h-12 flex items-center px-4 text-left border border-gray-200 hover:border-blue-300 hover:bg-blue-50 rounded-lg"
                        onClick={handleUsernameRecovery}
                    >
                        <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center mr-3">
                            <UserOutlined className="text-white text-sm" />
                        </div>
                        <span className="text-gray-800 font-medium">Нэвтрэх нэр сэргээх</span>
                        <span className="text-gray-400 ml-auto">›</span>
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
