import React, { useRef } from 'react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

const NeptuneBusinessPlan = () => {
  const contentRef = useRef<HTMLDivElement>(null)

  // Data for CAPEX Global
  const capexData = [
    { name: 'Industrial Platform', value: 1200000000, color: '#2196F3' },
    { name: 'Maritime / Offshore', value: 800000000, color: '#4CAF50' },
    { name: 'Digital Campus', value: 1500000000, color: '#FF9800' },
    { name: 'General Infrastructure', value: 300000000, color: '#9E9E9E' }
  ]

  // Data for Revenue Model
  const revenueData = [
    { name: 'Leasing', value: 45, color: '#2196F3' },
    { name: 'Service Fees', value: 25, color: '#4CAF50' },
    { name: 'Partnerships', value: 20, color: '#FF9800' },
    { name: 'Events', value: 10, color: '#9C27B0' }
  ]

  // Data for Phased Investment
  const phasedData = [
    { phase: 'Phase 1', amount: 900000000, color: '#2196F3' },
    { phase: 'Phase 2', amount: 1400000000, color: '#4CAF50' },
    { phase: 'Phase 3', amount: 1500000000, color: '#FF9800' }
  ]

  // Data for Revenue Projection
  const projectionData = [
    { year: 'Year 1', revenue: 50000000 },
    { year: 'Year 2', revenue: 120000000 },
    { year: 'Year 3', revenue: 250000000 },
    { year: 'Year 4', revenue: 400000000 },
    { year: 'Year 5', revenue: 600000000 }
  ]

  // Data for Operating Costs
  const opCostsData = [
    { category: 'Maintenance', value: 35, color: '#2196F3' },
    { category: 'Utilities', value: 25, color: '#4CAF50' },
    { category: 'Personnel', value: 30, color: '#FF9800' },
    { category: 'Marketing', value: 10, color: '#9C27B0' }
  ]

  // Data for Job Creation
  const jobData = [
    { phase: 'Construction', jobs: 2500, color: '#2196F3' },
    { phase: 'Operations', jobs: 1800, color: '#4CAF50' },
    { phase: 'Indirect', jobs: 3000, color: '#FF9800' }
  ]

  // Data for Break-Even Analysis
  const breakEvenData = [
    { year: 'Year 1', costs: 200, revenue: 50 },
    { year: 'Year 2', costs: 180, revenue: 120 },
    { year: 'Year 3', costs: 160, revenue: 250 },
    { year: 'Year 4', costs: 150, revenue: 400 },
    { year: 'Year 5', costs: 140, revenue: 600 }
  ]

  // Data for Tenant Mix
  const tenantData = [
    { name: 'Maritime', value: 30, color: '#2196F3' },
    { name: 'Tech/Digital', value: 35, color: '#4CAF50' },
    { name: 'Industrial', value: 25, color: '#FF9800' },
    { name: 'Services', value: 10, color: '#9C27B0' }
  ]

  // Data for Sustainability Metrics
  const sustainabilityData = [
    { metric: 'Solar', target: 80, achieved: 65 },
    { metric: 'Water Reuse', target: 70, achieved: 55 },
    { metric: 'Green Space', target: 60, achieved: 60 },
    { metric: 'EV Charging', target: 90, achieved: 75 }
  ]

  const formatCurrency = (value: number) => {
    return `€${(value / 1000000000).toFixed(1)}B`
  }

  const formatMillions = (value: number) => {
    return `€${value}M`
  }

  const exportToPDF = async () => {
    if (!contentRef.current) return

    try {
      const element = contentRef.current
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = canvas.width
      const imgHeight = canvas.height
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
      const imgX = (pdfWidth - imgWidth * ratio) / 2
      const imgY = 0

      // Calculate number of pages needed
      const pageHeight = imgHeight * ratio
      const totalPages = Math.ceil(pageHeight / pdfHeight)

      for (let i = 0; i < totalPages; i++) {
        if (i > 0) {
          pdf.addPage()
        }
        const yOffset = -i * pdfHeight / ratio
        pdf.addImage(imgData, 'PNG', imgX, yOffset * ratio, imgWidth * ratio, imgHeight * ratio)
      }

      pdf.save('Neptune_Business_Plan.pdf')
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Error generating PDF. Please try again.')
    }
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      <div className="no-print" style={{ textAlign: 'center', marginBottom: '30px' }}>
        <button
          onClick={exportToPDF}
          style={{
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            padding: '15px 40px',
            fontSize: '18px',
            borderRadius: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            fontWeight: 'bold'
          }}
        >
          Download PDF
        </button>
      </div>

      <div ref={contentRef} style={{ backgroundColor: 'white', padding: '40px', borderRadius: '8px' }}>
        <h1 style={{ textAlign: 'center', color: '#1976D2', marginBottom: '40px', fontSize: '36px' }}>
          Neptune Business Plan – Data Sheet
        </h1>

        {/* 1. CAPEX Global */}
        <div style={{ marginBottom: '60px', pageBreakInside: 'avoid' }}>
          <h2 style={{ color: '#1976D2', marginBottom: '20px', borderBottom: '3px solid #2196F3', paddingBottom: '10px' }}>
            1️⃣ CAPEX Global – Pie / Stacked Bar
          </h2>
          <p style={{ color: '#666', marginBottom: '15px', fontStyle: 'italic' }}>
            <strong>Color Coding:</strong> Industrial = Blue, Maritime = Green, Digital = Orange, Infra = Grey
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Platform / Infrastructure</th>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>CAPEX (EUR)</th>
              </tr>
            </thead>
            <tbody>
              {capexData.map((item, index) => (
                <tr key={index}>
                  <td style={{ border: '1px solid #ddd', padding: '12px' }}>{item.name}</td>
                  <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>
                    {formatCurrency(item.value)}
                  </td>
                </tr>
              ))}
              <tr style={{ backgroundColor: '#f5f5f5', fontWeight: 'bold' }}>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>Total</td>
                <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>
                  {formatCurrency(capexData.reduce((sum, item) => sum + item.value, 0))}
                </td>
              </tr>
            </tbody>
          </table>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={capexData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {capexData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* 2. Revenue Model */}
        <div style={{ marginBottom: '60px', pageBreakInside: 'avoid' }}>
          <h2 style={{ color: '#1976D2', marginBottom: '20px', borderBottom: '3px solid #2196F3', paddingBottom: '10px' }}>
            2️⃣ Revenue Model – Pie Chart
          </h2>
          <p style={{ color: '#666', marginBottom: '15px', fontStyle: 'italic' }}>
            <strong>Color Coding:</strong> Leasing = Blue, Service Fees = Green, Partnerships = Orange, Events = Purple
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Revenue Source</th>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>Percentage (%)</th>
              </tr>
            </thead>
            <tbody>
              {revenueData.map((item, index) => (
                <tr key={index}>
                  <td style={{ border: '1px solid #ddd', padding: '12px' }}>{item.name}</td>
                  <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>{item.value}%</td>
                </tr>
              ))}
            </tbody>
          </table>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={revenueData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {revenueData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* 3. Phased Investment */}
        <div style={{ marginBottom: '60px', pageBreakInside: 'avoid' }}>
          <h2 style={{ color: '#1976D2', marginBottom: '20px', borderBottom: '3px solid #2196F3', paddingBottom: '10px' }}>
            3️⃣ Phased Investment Timeline – Stacked Bar Chart
          </h2>
          <p style={{ color: '#666', marginBottom: '15px', fontStyle: 'italic' }}>
            <strong>Color Coding:</strong> Phase 1 = Blue, Phase 2 = Green, Phase 3 = Orange
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Phase</th>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>Investment (EUR)</th>
              </tr>
            </thead>
            <tbody>
              {phasedData.map((item, index) => (
                <tr key={index}>
                  <td style={{ border: '1px solid #ddd', padding: '12px' }}>{item.phase}</td>
                  <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>
                    {formatCurrency(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={phasedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="phase" />
              <YAxis tickFormatter={(value) => `€${(value / 1000000000).toFixed(1)}B`} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Legend />
              <Bar dataKey="amount" name="Investment">
                {phasedData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 4. Revenue Projection */}
        <div style={{ marginBottom: '60px', pageBreakInside: 'avoid' }}>
          <h2 style={{ color: '#1976D2', marginBottom: '20px', borderBottom: '3px solid #2196F3', paddingBottom: '10px' }}>
            4️⃣ Revenue Projection (5 Years) – Line Chart
          </h2>
          <p style={{ color: '#666', marginBottom: '15px', fontStyle: 'italic' }}>
            <strong>Color Coding:</strong> Revenue Line = Blue
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Year</th>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>Revenue (EUR Million)</th>
              </tr>
            </thead>
            <tbody>
              {projectionData.map((item, index) => (
                <tr key={index}>
                  <td style={{ border: '1px solid #ddd', padding: '12px' }}>{item.year}</td>
                  <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>
                    {formatMillions(item.revenue / 1000000)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={projectionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis tickFormatter={(value) => `€${value / 1000000}M`} />
              <Tooltip formatter={(value: number) => `€${value / 1000000}M`} />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#2196F3" strokeWidth={3} name="Revenue" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 5. Operating Costs Breakdown */}
        <div style={{ marginBottom: '60px', pageBreakInside: 'avoid' }}>
          <h2 style={{ color: '#1976D2', marginBottom: '20px', borderBottom: '3px solid #2196F3', paddingBottom: '10px' }}>
            5️⃣ Operating Costs Breakdown – Pie Chart
          </h2>
          <p style={{ color: '#666', marginBottom: '15px', fontStyle: 'italic' }}>
            <strong>Color Coding:</strong> Maintenance = Blue, Utilities = Green, Personnel = Orange, Marketing = Purple
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Category</th>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>Percentage (%)</th>
              </tr>
            </thead>
            <tbody>
              {opCostsData.map((item, index) => (
                <tr key={index}>
                  <td style={{ border: '1px solid #ddd', padding: '12px' }}>{item.category}</td>
                  <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>{item.value}%</td>
                </tr>
              ))}
            </tbody>
          </table>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={opCostsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, value }) => `${category}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {opCostsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* 6. Job Creation Impact */}
        <div style={{ marginBottom: '60px', pageBreakInside: 'avoid' }}>
          <h2 style={{ color: '#1976D2', marginBottom: '20px', borderBottom: '3px solid #2196F3', paddingBottom: '10px' }}>
            6️⃣ Job Creation Impact – Bar Chart
          </h2>
          <p style={{ color: '#666', marginBottom: '15px', fontStyle: 'italic' }}>
            <strong>Color Coding:</strong> Construction = Blue, Operations = Green, Indirect = Orange
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Phase</th>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>Jobs Created</th>
              </tr>
            </thead>
            <tbody>
              {jobData.map((item, index) => (
                <tr key={index}>
                  <td style={{ border: '1px solid #ddd', padding: '12px' }}>{item.phase}</td>
                  <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>
                    {item.jobs.toLocaleString()}
                  </td>
                </tr>
              ))}
              <tr style={{ backgroundColor: '#f5f5f5', fontWeight: 'bold' }}>
                <td style={{ border: '1px solid #ddd', padding: '12px' }}>Total</td>
                <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>
                  {jobData.reduce((sum, item) => sum + item.jobs, 0).toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={jobData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="phase" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="jobs" name="Jobs Created">
                {jobData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 7. Break-Even Analysis */}
        <div style={{ marginBottom: '60px', pageBreakInside: 'avoid' }}>
          <h2 style={{ color: '#1976D2', marginBottom: '20px', borderBottom: '3px solid #2196F3', paddingBottom: '10px' }}>
            7️⃣ Break-Even Analysis – Line Chart
          </h2>
          <p style={{ color: '#666', marginBottom: '15px', fontStyle: 'italic' }}>
            <strong>Color Coding:</strong> Costs = Red, Revenue = Green
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Year</th>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>Costs (€M)</th>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>Revenue (€M)</th>
              </tr>
            </thead>
            <tbody>
              {breakEvenData.map((item, index) => (
                <tr key={index}>
                  <td style={{ border: '1px solid #ddd', padding: '12px' }}>{item.year}</td>
                  <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>€{item.costs}M</td>
                  <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>€{item.revenue}M</td>
                </tr>
              ))}
            </tbody>
          </table>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={breakEvenData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis tickFormatter={(value) => `€${value}M`} />
              <Tooltip formatter={(value: number) => `€${value}M`} />
              <Legend />
              <Line type="monotone" dataKey="costs" stroke="#f44336" strokeWidth={3} name="Costs" />
              <Line type="monotone" dataKey="revenue" stroke="#4CAF50" strokeWidth={3} name="Revenue" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 8. Tenant Mix */}
        <div style={{ marginBottom: '60px', pageBreakInside: 'avoid' }}>
          <h2 style={{ color: '#1976D2', marginBottom: '20px', borderBottom: '3px solid #2196F3', paddingBottom: '10px' }}>
            8️⃣ Tenant Mix Distribution – Pie Chart
          </h2>
          <p style={{ color: '#666', marginBottom: '15px', fontStyle: 'italic' }}>
            <strong>Color Coding:</strong> Maritime = Blue, Tech/Digital = Green, Industrial = Orange, Services = Purple
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Tenant Type</th>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>Percentage (%)</th>
              </tr>
            </thead>
            <tbody>
              {tenantData.map((item, index) => (
                <tr key={index}>
                  <td style={{ border: '1px solid #ddd', padding: '12px' }}>{item.name}</td>
                  <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>{item.value}%</td>
                </tr>
              ))}
            </tbody>
          </table>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={tenantData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {tenantData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* 9. Sustainability Metrics */}
        <div style={{ marginBottom: '60px', pageBreakInside: 'avoid' }}>
          <h2 style={{ color: '#1976D2', marginBottom: '20px', borderBottom: '3px solid #2196F3', paddingBottom: '10px' }}>
            9️⃣ Sustainability Metrics – Grouped Bar Chart
          </h2>
          <p style={{ color: '#666', marginBottom: '15px', fontStyle: 'italic' }}>
            <strong>Color Coding:</strong> Target = Blue, Achieved = Green
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>Metric</th>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>Target (%)</th>
                <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>Achieved (%)</th>
              </tr>
            </thead>
            <tbody>
              {sustainabilityData.map((item, index) => (
                <tr key={index}>
                  <td style={{ border: '1px solid #ddd', padding: '12px' }}>{item.metric}</td>
                  <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>{item.target}%</td>
                  <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'right' }}>{item.achieved}%</td>
                </tr>
              ))}
            </tbody>
          </table>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sustainabilityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="metric" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="target" fill="#2196F3" name="Target" />
              <Bar dataKey="achieved" fill="#4CAF50" name="Achieved" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Footer */}
        <div style={{ marginTop: '60px', paddingTop: '20px', borderTop: '2px solid #ddd', textAlign: 'center', color: '#666' }}>
          <p>Neptune Business Plan Data Sheet | Generated for Piktochart Use</p>
          <p style={{ fontSize: '14px', marginTop: '10px' }}>
            All charts and tables are formatted for easy import into Piktochart
          </p>
        </div>
      </div>
    </div>
  )
}

export default NeptuneBusinessPlan
