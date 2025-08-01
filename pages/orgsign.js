// organization login
import React, { useEffect } from "react";
import { Layout, Form } from "antd";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { isEmpty } from "lodash";
import orgActions from "@avexa/redux/OrgAuth/actions";
import LoginForm from "@avexa/components/SignIn/LoginForm";
import logoImage from "@avexa/assets/images/avexaLogo.png";
import SignInWrapper from "@avexa/components/SignIn/styles";
import { config } from "@avexa/config/site.config";

const { Content } = Layout;

export default function OrgSignInPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [signinForm] = Form.useForm();
  const { currentOrg, isFetching, actionType } = useSelector(
    (state) => state.OrgAuth
  );

  const { orgLogin } = orgActions;

  // Helper function to check onboarding status
  const checkOnboardingStatus = (orgData) => {
    console.log("🔍 Checking onboarding status for:", orgData);
    
    if (!orgData || isEmpty(orgData)) {
      console.log("❌ No org data provided");
      return false;
    }

    // The onboarded field is nested inside the org object
    const onboardedValue = orgData?.org?.onboarded;
    console.log("📊 Onboarded value:", onboardedValue, typeof onboardedValue);

    // Handle different data types for onboarded field
    if (typeof onboardedValue === "boolean") {
      return onboardedValue;
    }

    if (typeof onboardedValue === "string") {
      return onboardedValue.toLowerCase() === "true";
    }

    if (typeof onboardedValue === "number") {
      return onboardedValue === 1;
    }

    console.log("⚠️ Onboarded value not recognized, defaulting to false");
    return false;
  };

  // Helper function to navigate based on onboarding status
  const navigateBasedOnStatus = (orgData) => {
    console.log("🧭 Navigation helper called");
    console.log("🏢 Organization data:", orgData);
    console.log("🔗 Org nested object:", orgData?.org);
    console.log("✅ Onboarded value:", orgData?.org?.onboarded);

    const isOnboarded = checkOnboardingStatus(orgData);
    console.log("🎯 Is onboarded (processed):", isOnboarded);

    // Store org data in session storage before navigation
    try {
      sessionStorage.setItem("currentOrg", JSON.stringify(orgData));
      console.log("💾 Org data stored in session storage");
    } catch (error) {
      console.error("❌ Error storing org data:", error);
    }

    if (isOnboarded) {
      console.log("➡️ Navigating to dashboard");
      router.push("/dashboard");
    } else {
      console.log("➡️ Navigating to org-onboarding");
      router.push("/org-onboarding");
    }
  };

  // Handle login success and check onboarding status
  useEffect(() => {
    console.log("🔄 Login success useEffect triggered");
    console.log("📋 Action Type:", actionType);
    console.log("🏢 Current Org:", currentOrg);
    
    if (actionType === "ORG_LOGIN_SUCCESS" && !isEmpty(currentOrg)) {
      console.log("✅ Login successful, processing navigation");
      navigateBasedOnStatus(currentOrg);
    }
  }, [actionType, currentOrg, router]);

  // Check if org is already logged in (from session storage on page refresh)
  useEffect(() => {
    console.log("🔄 Session check useEffect triggered");
    
    const storedOrg = sessionStorage.getItem("currentOrg");
    console.log("💾 Stored org data:", storedOrg ? "Found" : "Not found");
    
    if (storedOrg) {
      try {
        const orgData = JSON.parse(storedOrg);
        console.log("📊 Parsed org data:", orgData);
        
        if (orgData && !isEmpty(orgData)) {
          console.log("✅ Valid stored org data found, navigating");
          navigateBasedOnStatus(orgData);
        }
      } catch (error) {
        console.error("❌ Error parsing stored org data:", error);
        sessionStorage.removeItem("currentOrg");
      }
    }
  }, [router]);

  const onFinish = (values) => {
    console.log("🚀 Login form submitted");
    console.log("📝 Form values:", { email: values?.email, password: "***" });
    
    dispatch(
      orgLogin(config.orgLogin, {
        username: values?.email,
        password: values?.password,
      })
    );
  };

  return (
    <SignInWrapper>
      <Layout className="sign-in-layout">
        <Content className="sign-in-content">
          <div className="sign-in-form-wrapper">
            <div className="sign-in-form-inner">
              <div className="sign-in-form-header">
                <Image
                  src={logoImage}
                  alt="Avexa Logo"
                  width={200}
                  height={60}
                  priority
                />
                <h2>Organization Sign In</h2>
              </div>
              <LoginForm 
                form={signinForm}
                onFinish={onFinish}
                loading={isFetching}
              />
            </div>
          </div>
        </Content>
      </Layout>
    </SignInWrapper>
  );
}