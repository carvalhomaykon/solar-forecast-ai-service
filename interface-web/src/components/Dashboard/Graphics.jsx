import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Graphics = ({ data }) => {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart
                data={data}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                
                <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                    dy={10}
                    angle={-30}
                    textAnchor="end"
                    height={60}
                />
                
                <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                />
                
                <Tooltip 
                    contentStyle={{ 
                        borderRadius: '10px', 
                        border: 'none', 
                        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' 
                    }}
                />
                
                <Legend 
                    verticalAlign="top" 
                    align="right" 
                    iconType="circle" 
                    height={36}
                />

                <Bar 
                    dataKey="previsao_kwh" 
                    name="Energia Gerada (kWh)"
                    fill="#f59e0b"
                    radius={[8, 8, 0, 0]} // bordas arredondadas
                    barSize={30}
                    animationDuration={1200}
                />
            </BarChart>
        </ResponsiveContainer>
    );
}

export default Graphics;