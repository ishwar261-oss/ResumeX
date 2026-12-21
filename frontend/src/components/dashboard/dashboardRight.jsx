
import React from 'react'
import {
  Sparkles,
  ChartNoAxesColumn,
  FileText,
  LayoutGrid,
  Download,
} from 'lucide-react'

const DashboardRight = () => {
  return (
    <div className="dashboard-right-content">

      <div className="dashboard-right-content-top">

        <div className="dashboard-workspace-summary">
          <h3>Quick Stats <ChartNoAxesColumn size={17} /></h3>
          <p>Your resume workspace at a glance</p>
        </div>
      </div>

    
      <div className="dashboard-right-content-bottom">

        <div className="quick-stats-heading">
          <ChartNoAxesColumn size={21} />
          <h3>Quick Stats</h3>
        </div>

        <div className="quick-stats-grid">

          <div className="stat-item">
            <div className="stat-icon blue">
              <FileText />
            </div>
            <div>
              <h3>0</h3>
              <p>Resumes created</p>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon purple">
              <LayoutGrid />
            </div>
            <div>
              <h3>4</h3>
              <p>Resume templates</p>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon green">
              <Sparkles />
            </div>
            <div>
              <h3>Live</h3>
              <p>Resume preview</p>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon orange">
              <Download />
            </div>
            <div>
              <h3>PDF</h3>
              <p>Download format</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default DashboardRight
