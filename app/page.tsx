'use client';

import { useRef, useState } from 'react';

export default function Home() {
  const documentRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      const { jsPDF } = await import('jspdf');
      const html2canvas = (await import('html2canvas')).default;

      if (!documentRef.current) return;

      const pages = documentRef.current.querySelectorAll('.page');
      const pdf = new jsPDF('p', 'mm', 'a4');

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i] as HTMLElement;
        const canvas = await html2canvas(page, {
          scale: 2,
          useCORS: true,
          logging: false,
        });

        const imgData = canvas.toDataURL('image/png');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        if (i > 0) {
          pdf.addPage();
        }

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      }

      pdf.save('Neptune-Business-Plan.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Neptune Business Plan</h1>
        <p>Piktochart Data Sheet Generator</p>
      </div>

      <div className="controls">
        <button
          className="download-btn"
          onClick={handleDownload}
          disabled={isGenerating}
        >
          {isGenerating ? 'Generating PDF...' : 'Download PDF'}
        </button>
      </div>

      <div className="document" ref={documentRef}>
        {/* Page 1 */}
        <div className="page page-break">
          <div className="doc-header">
            <h1>Neptune Business Plan</h1>
            <p>Piktochart Data Sheet</p>
          </div>

          {/* Section 1: CAPEX Global */}
          <div className="section">
            <h2>1️⃣ CAPEX Global – Pie / Stacked Bar</h2>

            <div className="chart-info">
              <p><strong>Chart Type:</strong> Pie Chart or Stacked Bar Chart</p>
              <div className="color-legend">
                <div className="color-item">
                  <div className="color-box" style={{ background: '#3b82f6' }}></div>
                  <span>Industrial = Blue</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#10b981' }}></div>
                  <span>Maritime = Green</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#f97316' }}></div>
                  <span>Digital = Orange</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#6b7280' }}></div>
                  <span>Infra = Grey</span>
                </div>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Platform / Infrastructure</th>
                  <th>CAPEX (EUR)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Industrial Platform</td>
                  <td>€1,200,000,000</td>
                </tr>
                <tr>
                  <td>Maritime / Offshore</td>
                  <td>€800,000,000</td>
                </tr>
                <tr>
                  <td>Digital Campus</td>
                  <td>€1,500,000,000</td>
                </tr>
                <tr>
                  <td>General Infrastructure</td>
                  <td>€300,000,000</td>
                </tr>
              </tbody>
            </table>

            <div className="chart-container">
              <div className="bar-chart">
                <div className="bar-item">
                  <div className="bar-label">Industrial Platform</div>
                  <div className="bar-visual" style={{
                    background: '#3b82f6',
                    width: 'calc(100% * 1200/1500)'
                  }}>
                    €1.2B (33.3%)
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Maritime / Offshore</div>
                  <div className="bar-visual" style={{
                    background: '#10b981',
                    width: 'calc(100% * 800/1500)'
                  }}>
                    €800M (22.2%)
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Digital Campus</div>
                  <div className="bar-visual" style={{
                    background: '#f97316',
                    width: 'calc(100% * 1500/1500)'
                  }}>
                    €1.5B (41.7%)
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">General Infrastructure</div>
                  <div className="bar-visual" style={{
                    background: '#6b7280',
                    width: 'calc(100% * 300/1500)'
                  }}>
                    €300M (8.3%)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page 2 */}
        <div className="page page-break">
          {/* Section 2: Revenue Model */}
          <div className="section">
            <h2>2️⃣ Revenue Model – Pie Chart</h2>

            <div className="chart-info">
              <p><strong>Chart Type:</strong> Pie Chart</p>
              <div className="color-legend">
                <div className="color-item">
                  <div className="color-box" style={{ background: '#3b82f6' }}></div>
                  <span>Lease Revenue = Blue</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#10b981' }}></div>
                  <span>Service Fees = Green</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#f97316' }}></div>
                  <span>Energy Sales = Orange</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#8b5cf6' }}></div>
                  <span>Data/Digital = Purple</span>
                </div>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Revenue Stream</th>
                  <th>Annual Revenue (EUR)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Lease Revenue</td>
                  <td>€450,000,000</td>
                </tr>
                <tr>
                  <td>Service Fees</td>
                  <td>€200,000,000</td>
                </tr>
                <tr>
                  <td>Energy Sales</td>
                  <td>€180,000,000</td>
                </tr>
                <tr>
                  <td>Data/Digital Services</td>
                  <td>€170,000,000</td>
                </tr>
              </tbody>
            </table>

            <div className="chart-container">
              <div className="bar-chart">
                <div className="bar-item">
                  <div className="bar-label">Lease Revenue</div>
                  <div className="bar-visual" style={{
                    background: '#3b82f6',
                    width: 'calc(100% * 450/450)'
                  }}>
                    €450M (45%)
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Service Fees</div>
                  <div className="bar-visual" style={{
                    background: '#10b981',
                    width: 'calc(100% * 200/450)'
                  }}>
                    €200M (20%)
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Energy Sales</div>
                  <div className="bar-visual" style={{
                    background: '#f97316',
                    width: 'calc(100% * 180/450)'
                  }}>
                    €180M (18%)
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Data/Digital Services</div>
                  <div className="bar-visual" style={{
                    background: '#8b5cf6',
                    width: 'calc(100% * 170/450)'
                  }}>
                    €170M (17%)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Timeline */}
          <div className="section">
            <h2>3️⃣ Project Timeline – Gantt Chart</h2>

            <div className="chart-info">
              <p><strong>Chart Type:</strong> Gantt Chart / Timeline</p>
              <div className="color-legend">
                <div className="color-item">
                  <div className="color-box" style={{ background: '#3b82f6' }}></div>
                  <span>Phase 1 = Blue</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#10b981' }}></div>
                  <span>Phase 2 = Green</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#f97316' }}></div>
                  <span>Phase 3 = Orange</span>
                </div>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Phase</th>
                  <th>Timeline</th>
                  <th>Key Deliverables</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Phase 1: Planning & Permits</td>
                  <td>Q1 2025 - Q4 2025</td>
                  <td>Regulatory approvals, site preparation</td>
                </tr>
                <tr>
                  <td>Phase 2: Construction</td>
                  <td>Q1 2026 - Q4 2027</td>
                  <td>Infrastructure build-out</td>
                </tr>
                <tr>
                  <td>Phase 3: Operations Launch</td>
                  <td>Q1 2028 onwards</td>
                  <td>Full operational capacity</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Page 3 */}
        <div className="page page-break">
          {/* Section 4: Employment Impact */}
          <div className="section">
            <h2>4️⃣ Employment Impact – Bar Chart</h2>

            <div className="chart-info">
              <p><strong>Chart Type:</strong> Horizontal Bar Chart</p>
              <div className="color-legend">
                <div className="color-item">
                  <div className="color-box" style={{ background: '#3b82f6' }}></div>
                  <span>Construction Jobs = Blue</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#10b981' }}></div>
                  <span>Permanent Jobs = Green</span>
                </div>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Job Category</th>
                  <th>Number of Jobs</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Construction Phase Jobs</td>
                  <td>12,000</td>
                </tr>
                <tr>
                  <td>Permanent Operational Jobs</td>
                  <td>5,500</td>
                </tr>
                <tr>
                  <td>Indirect/Induced Jobs</td>
                  <td>8,000</td>
                </tr>
              </tbody>
            </table>

            <div className="chart-container">
              <div className="bar-chart">
                <div className="bar-item">
                  <div className="bar-label">Construction Phase</div>
                  <div className="bar-visual" style={{
                    background: '#3b82f6',
                    width: 'calc(100% * 12000/12000)'
                  }}>
                    12,000 jobs
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Permanent Operational</div>
                  <div className="bar-visual" style={{
                    background: '#10b981',
                    width: 'calc(100% * 5500/12000)'
                  }}>
                    5,500 jobs
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Indirect/Induced</div>
                  <div className="bar-visual" style={{
                    background: '#f97316',
                    width: 'calc(100% * 8000/12000)'
                  }}>
                    8,000 jobs
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 5: Sustainability */}
          <div className="section">
            <h2>5️⃣ Sustainability Metrics – Icon Stats</h2>

            <div className="chart-info">
              <p><strong>Chart Type:</strong> Icon Statistics / Infographic</p>
              <div className="color-legend">
                <div className="color-item">
                  <div className="color-box" style={{ background: '#10b981' }}></div>
                  <span>Green Energy = Green</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#3b82f6' }}></div>
                  <span>Water Usage = Blue</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#8b5cf6' }}></div>
                  <span>Carbon Reduction = Purple</span>
                </div>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Sustainability Metric</th>
                  <th>Target / Achievement</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Renewable Energy Usage</td>
                  <td>80% by 2030</td>
                </tr>
                <tr>
                  <td>CO₂ Reduction</td>
                  <td>500,000 tons/year</td>
                </tr>
                <tr>
                  <td>Water Recycling</td>
                  <td>70% recycled water</td>
                </tr>
                <tr>
                  <td>Green Building Certification</td>
                  <td>LEED Platinum</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Page 4 */}
        <div className="page page-break">
          {/* Section 6: Financial Projections */}
          <div className="section">
            <h2>6️⃣ Financial Projections – Line/Area Chart</h2>

            <div className="chart-info">
              <p><strong>Chart Type:</strong> Line Chart or Area Chart</p>
              <div className="color-legend">
                <div className="color-item">
                  <div className="color-box" style={{ background: '#3b82f6' }}></div>
                  <span>Revenue = Blue</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#10b981' }}></div>
                  <span>EBITDA = Green</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#f97316' }}></div>
                  <span>Net Profit = Orange</span>
                </div>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Revenue (EUR M)</th>
                  <th>EBITDA (EUR M)</th>
                  <th>Net Profit (EUR M)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2028</td>
                  <td>€450</td>
                  <td>€180</td>
                  <td>€90</td>
                </tr>
                <tr>
                  <td>2029</td>
                  <td>€720</td>
                  <td>€320</td>
                  <td>€180</td>
                </tr>
                <tr>
                  <td>2030</td>
                  <td>€1,000</td>
                  <td>€450</td>
                  <td>€280</td>
                </tr>
                <tr>
                  <td>2031</td>
                  <td>€1,200</td>
                  <td>€580</td>
                  <td>€380</td>
                </tr>
                <tr>
                  <td>2032</td>
                  <td>€1,350</td>
                  <td>€680</td>
                  <td>€480</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Section 7: Market Share */}
          <div className="section">
            <h2>7️⃣ Market Share Analysis – Donut Chart</h2>

            <div className="chart-info">
              <p><strong>Chart Type:</strong> Donut Chart</p>
              <div className="color-legend">
                <div className="color-item">
                  <div className="color-box" style={{ background: '#3b82f6' }}></div>
                  <span>Neptune = Blue</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#6b7280' }}></div>
                  <span>Competitors = Grey shades</span>
                </div>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Company/Entity</th>
                  <th>Market Share (%)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Neptune</td>
                  <td>35%</td>
                </tr>
                <tr>
                  <td>Competitor A</td>
                  <td>25%</td>
                </tr>
                <tr>
                  <td>Competitor B</td>
                  <td>20%</td>
                </tr>
                <tr>
                  <td>Competitor C</td>
                  <td>12%</td>
                </tr>
                <tr>
                  <td>Others</td>
                  <td>8%</td>
                </tr>
              </tbody>
            </table>

            <div className="chart-container">
              <div className="bar-chart">
                <div className="bar-item">
                  <div className="bar-label">Neptune</div>
                  <div className="bar-visual" style={{
                    background: '#3b82f6',
                    width: 'calc(100% * 35/35)'
                  }}>
                    35%
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Competitor A</div>
                  <div className="bar-visual" style={{
                    background: '#6b7280',
                    width: 'calc(100% * 25/35)'
                  }}>
                    25%
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Competitor B</div>
                  <div className="bar-visual" style={{
                    background: '#9ca3af',
                    width: 'calc(100% * 20/35)'
                  }}>
                    20%
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Competitor C</div>
                  <div className="bar-visual" style={{
                    background: '#d1d5db',
                    width: 'calc(100% * 12/35)'
                  }}>
                    12%
                  </div>
                </div>
                <div className="bar-item">
                  <div className="bar-label">Others</div>
                  <div className="bar-visual" style={{
                    background: '#e5e7eb',
                    width: 'calc(100% * 8/35)',
                    color: '#333'
                  }}>
                    8%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page 5 */}
        <div className="page">
          {/* Section 8: Risk Assessment */}
          <div className="section">
            <h2>8️⃣ Risk Assessment Matrix – Heat Map</h2>

            <div className="chart-info">
              <p><strong>Chart Type:</strong> Risk Matrix / Heat Map</p>
              <div className="color-legend">
                <div className="color-item">
                  <div className="color-box" style={{ background: '#10b981' }}></div>
                  <span>Low Risk = Green</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#fbbf24' }}></div>
                  <span>Medium Risk = Yellow</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#f97316' }}></div>
                  <span>High Risk = Orange</span>
                </div>
                <div className="color-item">
                  <div className="color-box" style={{ background: '#ef4444' }}></div>
                  <span>Critical Risk = Red</span>
                </div>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Risk Category</th>
                  <th>Impact Level</th>
                  <th>Mitigation Strategy</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Regulatory Delays</td>
                  <td style={{ color: '#fbbf24', fontWeight: 'bold' }}>Medium</td>
                  <td>Early engagement with authorities</td>
                </tr>
                <tr>
                  <td>Cost Overruns</td>
                  <td style={{ color: '#f97316', fontWeight: 'bold' }}>High</td>
                  <td>Contingency budget 15%</td>
                </tr>
                <tr>
                  <td>Market Demand Fluctuation</td>
                  <td style={{ color: '#fbbf24', fontWeight: 'bold' }}>Medium</td>
                  <td>Diversified revenue streams</td>
                </tr>
                <tr>
                  <td>Environmental Compliance</td>
                  <td style={{ color: '#10b981', fontWeight: 'bold' }}>Low</td>
                  <td>Pre-approved sustainability plan</td>
                </tr>
                <tr>
                  <td>Technology Obsolescence</td>
                  <td style={{ color: '#fbbf24', fontWeight: 'bold' }}>Medium</td>
                  <td>Modular design for upgrades</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Section 9: Stakeholder Analysis */}
          <div className="section">
            <h2>9️⃣ Stakeholder Analysis – Bubble Chart</h2>

            <div className="chart-info">
              <p><strong>Chart Type:</strong> Bubble Chart or Network Diagram</p>
              <p><strong>Suggestion:</strong> Position stakeholders by Influence (X-axis) and Interest (Y-axis), bubble size = importance</p>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Stakeholder</th>
                  <th>Influence</th>
                  <th>Interest</th>
                  <th>Engagement Strategy</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Government Agencies</td>
                  <td>High</td>
                  <td>High</td>
                  <td>Regular reporting & compliance</td>
                </tr>
                <tr>
                  <td>Local Community</td>
                  <td>Medium</td>
                  <td>High</td>
                  <td>Community benefits programs</td>
                </tr>
                <tr>
                  <td>Investors</td>
                  <td>High</td>
                  <td>High</td>
                  <td>Quarterly updates & transparency</td>
                </tr>
                <tr>
                  <td>Technology Partners</td>
                  <td>Medium</td>
                  <td>Medium</td>
                  <td>Collaboration agreements</td>
                </tr>
                <tr>
                  <td>Environmental Groups</td>
                  <td>Medium</td>
                  <td>High</td>
                  <td>Sustainability reporting</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="note">
            <p><strong>Note:</strong> This data sheet is designed for Piktochart. Import the data tables into Piktochart and use the suggested chart types with the color coding provided. Each section includes visual suggestions to create professional, data-driven infographics.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
