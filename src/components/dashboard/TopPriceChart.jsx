
import React from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from 'recharts'

const TopPriceChart = ({products}) => {
   const chartData = [...products]
  .sort((a, b) => b.price - a.price)
  .slice(0, 10)
  .map((item, index) => ({
    x: index + 1,
    y: item.price,
    z: 100,
    name:
      item.title.length > 12
        ? item.title.substring(0, 12) + "..."
        : item.title,
  }));
  return (
    <div style={{ width: "100%", height: 400 }}>
  <ResponsiveContainer width="100%" height="100%">
    <ScatterChart
      margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20,
      }}
    >
      <CartesianGrid />

      <XAxis
        type="number"
        dataKey="x"
        name="Sıra"
      />

      <YAxis
        type="number"
        dataKey="y"
        name="Qiymət"
      />

      <ZAxis
        type="number"
        dataKey="z"
        range={[80, 80]}
      />

      <Tooltip
        formatter={(value, name) =>
          name === "y" ? [`$${value}`, "Qiymət"] : [value, name]
        }
        labelFormatter={(value) => `#${value}`}
      />

      <Scatter
        data={chartData}
        fill="#8884d8"
      />
    </ScatterChart>
  </ResponsiveContainer>
</div>
  )
}

export default TopPriceChart