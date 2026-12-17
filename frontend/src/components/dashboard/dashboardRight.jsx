
import React from 'react'
import {
  Sparkles,
  Pencil,
  Lightbulb,
  ChartNoAxesColumn,
  FileText,
  LayoutGrid,
  Smile,
  ArrowRight
} from 'lucide-react'

const DashboardRight = () => {
  return (
    <div className="dashboard-right-content">

      <div className="dashboard-right-content-top">

        <div className="resume-asst">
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
              <h3>3</h3>
              <p>Resumes Created</p>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon purple">
              <LayoutGrid />
            </div>
            <div>
              <h3>12+</h3>
              <p>Templates</p>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon green">
              <Sparkles />
            </div>
            <div>
              <h3>100%</h3>
              <p>Satisfaction</p>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon orange">
              <Smile />
            </div>
            <div>
              <h3>8</h3>
              <p>AI Suggestions</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default DashboardRight
