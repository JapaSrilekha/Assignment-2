import React, { useEffect, useState } from "react";
import { Row, Col, Spin, message } from "antd";
import UserCard from "./UserCard";
import "antd/dist/reset.css";

function App() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/users");
                if (!res.ok) throw new Error("API request failed");
                const data = await res.json();
                setUsers(data);
            } catch (err) {
                message.error(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h1 style={{ textAlign: "center", marginBottom: "20px" }}>User Profiles</h1>
            {loading ? (
                <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
                    <Spin size="large" />
                </div>
            ) : (
                <Row gutter={[16, 16]}>
                    {users.map((user) => (
                        <Col key={user.id} xs={24} sm={12} md={8} lg={6}>
                            <UserCard user={user} />
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
}

export default App;