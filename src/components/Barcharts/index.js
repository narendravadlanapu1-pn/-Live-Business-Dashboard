import { Component } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from "recharts";

import './index.css'
// Initial months
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

// Function to generate random data
const generateRandomData = () =>
  months.map((month) => ({
    month,
    sales: Math.floor(Math.random() * 5000) + 1000, // 1000–6000
    profit: Math.floor(Math.random() * 3000) + 500, // 500–3500
  }));

// Function to generate random colors
const getRandomColor = () => {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

class LiveBarChart extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: generateRandomData(),
      colors: months.map(() => getRandomColor()),
    };
  }

  componentDidMount() {
    // Update data every 3 seconds
    this.interval = setInterval(() => {
      this.setState({
        data: generateRandomData(),
        colors: months.map(() => getRandomColor()),
      });
    }, 3000);
  }

  componentWillUnmount() {
    clearInterval(this.interval); // Stop updating when component unmounts
  }

  render() {
    const { data, colors } = this.state;

    return (
      <div style={{ width: "100%", height: "400px", textAlign: "center" }}>
        <h1>📊 Live Business Dashboard</h1>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Legend />
            <Tooltip />
            <Bar dataKey="sales" animationDuration={1500}>
              {data.map((entry, index) => (
                <Cell key={`cell-sales-${index}`} fill={colors[index]} />
              ))}
            </Bar>
            <Bar dataKey="profit" animationDuration={1500}>
              {data.map((entry, index) => (
                <Cell key={`cell-profit-${index}`} fill={colors[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <img src="https://res.cloudinary.com/dftpcwyzm/image/upload/v1759558987/business-dash-board-vector_itl1g5.jpg" alt="dashboardImage" className="dashboardImage"/>
      </div>
    );
  }
}

export default LiveBarChart;
