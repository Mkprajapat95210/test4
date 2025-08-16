import React from 'react';
import NotFoundContent from '../components/NotFoundContent';
import Footer404 from '../components/Footer404';

const NotFoundPage: React.FC = () => {
  return (
    <div style={{
      color: '#444',
      margin: '0',
      font: 'normal 14px/20px Arial, Helvetica, sans-serif',
      height: '100vh',
      backgroundColor: '#fff',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{
        height: 'auto',
        minHeight: '100%',
        flexGrow: 1
      }}>
        <NotFoundContent />
      </div>
      <Footer404 />
    </div>
  );
};

export default NotFoundPage;