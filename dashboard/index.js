import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { loadState } from "@avexa/lib/helpers/sessionStorage";
import DefaultDashboard from "./DefaultDashboard";
// import PlatformAdminDashboard from "./PlatformAdminDashboard";
// import ApproverDashboard from "./ApproverDashboard";
// import ReviewerDashboard from "./ReviewerDashboard";
// import SupplierDashboard from "./SupplierDashboard";
// import AccountManagerDashboard from "./AccountManagerDashboard";

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const menu = useSelector((state) => state.Menu?.data || []);
  const currentUser = useSelector((state) => state.Auth.currentUser);
  const currentOrg = useSelector((state) => state.OrgAuth.currentOrg);

  // Add useEffect to handle loading state
  useEffect(() => {
    console.log("🔄 Dashboard useEffect triggered");
    console.log("👤 Current User:", currentUser);
    console.log("🏢 Current Org:", currentOrg);
    console.log("📋 Menu data:", menu);

    // Set loading to false once we have either user or org data
    // or after a timeout to prevent infinite loading
    const timer = setTimeout(() => {
      console.log("⏰ Setting loading to false after timeout");
      setIsLoading(false);
    }, 1000);

    // If we have authentication data, set loading to false immediately
    if (currentUser || currentOrg) {
      console.log("✅ Authentication data found, setting loading to false");
      setIsLoading(false);
      clearTimeout(timer);
    }

    return () => clearTimeout(timer);
  }, [currentUser, currentOrg, menu]);

  // Show loading while data is being loaded
  if (isLoading) {
    console.log("⏳ Dashboard is loading...");
    return <div>Loading dashboard...</div>;
  }

  // Check if either user or org exists
  if (!currentUser && !currentOrg) {
    console.log("❌ Dashboard - No user or org found");
    return <div>No user or organization found. Please login again.</div>;
  }

  // Determine which entity to use and entity type
  const activeEntity = currentUser || currentOrg;
  const entityType = currentUser ? "user" : "org";
  
  console.log("🎯 Active Entity:", activeEntity);
  console.log("📝 Entity Type:", entityType);

  return (
    <DefaultDashboard 
      activeEntity={activeEntity}
      entityType={entityType}
      menu={menu}
    />
  );
}