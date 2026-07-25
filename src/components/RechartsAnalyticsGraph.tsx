'use client'

import React from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { month: 'Jan', clicks: 12400 },
  { month: 'Feb', clicks: 18500 },
  { month: 'Mar', clicks: 14200 },
  { month: 'Apr', clicks: 24800 },
  { month: 'May', clicks: 32100 },
  { month: 'Jun', clicks: 28400 },
  { month: 'Jul', clicks: 42900 },
  { month: 'Aug', clicks: 38200 },
  { month: 'Sep', clicks: 48291 },
  { month: 'Oct', clicks: 41000 },
  { month: 'Nov', clicks: 36500 },
  { month: 'Dec', clicks: 29000 },
]

export function RechartsAnalyticsGraph() {
  return (
    <div className="w-full h-48 pt-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
          <defs>
            <linearGradient id="clickGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FF5A00" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#FF5A00" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="month"
            stroke="#525252"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#525252"
            fontSize={10}
            tickLine={false}
            axisLine={false}
            tickFormatter={(val) => `${val / 1000}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#09090b',
              borderColor: '#27272a',
              borderRadius: '12px',
              color: '#fff',
              fontSize: '12px',
            }}
            itemStyle={{ color: '#FF5A00' }}
            formatter={(value) => [`${Number(value).toLocaleString()} clicks`, 'Volume']}
          />
          <Area
            type="monotone"
            dataKey="clicks"
            stroke="#FF5A00"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#clickGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
