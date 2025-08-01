import React from "react";
import { Layout, Card, Typography, Space, Tag } from "antd";
import { UserOutlined, BankOutlined } from "@ant-design/icons";

const { Content, Header } = Layout;
const { Title, Text } = Typography;

export default function DefaultDashboard({ activeEntity, entityType, menu }) {
  console.log("🏠 DefaultDashboard rendered");
  console.log("🎯 Active Entity:", activeEntity);
  console.log("📝 Entity Type:", entityType);
  console.log("📋 Menu:", menu);

  const isOrganization = entityType === "org";
  const entityName = isOrganization 
    ? activeEntity?.org?.name || activeEntity?.name || "Organization"
    : activeEntity?.name || activeEntity?.username || "User";

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ background: "#fff", padding: "0 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <div style={{ display: "flex", alignItems: "center", height: "100%" }}>
          {isOrganization ? <BankOutlined style={{ fontSize: 24, marginRight: 12 }} /> : <UserOutlined style={{ fontSize: 24, marginRight: 12 }} />}
          <Title level={3} style={{ margin: 0 }}>
            {entityName} Dashboard
          </Title>
          <Tag color={isOrganization ? "blue" : "green"} style={{ marginLeft: 16 }}>
            {isOrganization ? "Organization" : "User"}
          </Tag>
        </div>
      </Header>
      
      <Content style={{ padding: "24px" }}>
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          <Card>
            <Title level={4}>Welcome to your Dashboard!</Title>
            <Text>
              You are successfully logged in as {isOrganization ? "an organization" : "a user"}.
            </Text>
          </Card>

          <Card title="Authentication Details">
            <Space direction="vertical">
              <Text><strong>Entity Type:</strong> {entityType}</Text>
              <Text><strong>Entity Name:</strong> {entityName}</Text>
              <Text><strong>Menu Items:</strong> {menu?.length || 0}</Text>
              {isOrganization && (
                <Text>
                  <strong>Onboarded:</strong> {activeEntity?.org?.onboarded ? "Yes" : "No"}
                </Text>
              )}
            </Space>
          </Card>

          {menu && menu.length > 0 && (
            <Card title="Available Menu Items">
              <Space wrap>
                {menu.map((item, index) => (
                  <Tag key={index} color="processing">
                    {item.name || item.title || `Menu Item ${index + 1}`}
                  </Tag>
                ))}
              </Space>
            </Card>
          )}

          <Card title="Debug Information" style={{ background: "#f5f5f5" }}>
            <pre style={{ fontSize: "12px", overflow: "auto" }}>
              {JSON.stringify({ activeEntity, entityType, menu }, null, 2)}
            </pre>
          </Card>
        </Space>
      </Content>
    </Layout>
  );
}