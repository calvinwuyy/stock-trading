import React from 'react';
import StockCard from '../components/StockCard';
import PortfolioTable from '../components/PortfolioTable';

const Dashboard = () => {
	return (
		<div>
			<h1>Stock Trading Dashboard</h1>
			<PortfolioTable />
			<StockCard />
		</div>
	);
};

export default Dashboard;
