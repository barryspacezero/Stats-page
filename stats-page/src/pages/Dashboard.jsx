import React from 'react';
import Header from '../components/Dashboard/Header';
import CreateNewInvoice from '../components/Dashboard/CreateNewInvoice';
import TimePeriod from '../components/Dashboard/TimePeriod';
import Earnings from '../components/Dashboard/Earnings';
import IncomeTrend from '../components/Dashboard/IncomeTrend';
import InvoicesList from '../components/Invoice/InvoicesList';

const Dashboard = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <div className="p-4 rounded-t-4xl">
        <CreateNewInvoice />
        <p className="text-center my-4 text-gray-500">
          Or Upload an existing invoice and set payment reminder
        </p>
        <TimePeriod />
        <Earnings />
        <IncomeTrend />
        <InvoicesList />
      </div>
    </div>
  );
};

export default Dashboard;