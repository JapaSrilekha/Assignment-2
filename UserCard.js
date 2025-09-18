import React, { useState } from "react";
import { Card, Button, Modal, Form, Input } from "antd";
import PropTypes from "prop-types";

function UserCard({ user }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();
    const [userData, setUserData] = useState(user);

    const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${userData.username}.svg?options[mood][]=happy`;

    const handleEdit = () => {
        form.setFieldsValue(userData);
        setIsModalOpen(true);
    };

    const handleSave = () => {
        form.validateFields().then((values) => {
            setUserData({ ...userData, ...values });
            setIsModalOpen(false);
        });
    };

    return (
        <>
            <Card
                cover={<img alt="avatar" src={avatarUrl} style={{ padding: "20px" }} />}
                actions={[
                    <Button type="link" onClick={handleEdit} key="edit">Edit</Button>,
                ]}
            >
                <Card.Meta
                    title={userData.name}
                    description={
                        <>
                            <p><strong>Email:</strong> {userData.email}</p>
                            <p><strong>Phone:</strong> {userData.phone}</p>
                            <p><strong>Website:</strong> {userData.website}</p>
                            <p><strong>Company:</strong> {userData.company.name}</p>
                        </>
                    }
                />
            </Card>

            <Modal
                title="Edit User"
                open={isModalOpen}
                onOk={handleSave}
                onCancel={() => setIsModalOpen(false)}
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="name" label="Name" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="email" label="Email" rules={[{ type: "email", required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="phone" label="Phone">
                        <Input />
                    </Form.Item>
                    <Form.Item name="website" label="Website">
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
}

UserCard.propTypes = {
    user: PropTypes.shape({
        username: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        email: PropTypes.string.isRequired,
        phone: PropTypes.string.isRequired,
        website: PropTypes.string.isRequired,
        company: PropTypes.shape({
            name: PropTypes.string.isRequired,
        }).isRequired,
    }).isRequired,
};

export default UserCard;