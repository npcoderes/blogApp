// components/AuthGate.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { Spin } from 'antd';

const AuthGate = ({ children }) => {
  const { isInitialized, isLoading } = useSelector((state) => state.auth);

  if (!isInitialized || isLoading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}>
        <Spin size="large" />
      </div>
    );
  }

  return children;
};

export default AuthGate;
