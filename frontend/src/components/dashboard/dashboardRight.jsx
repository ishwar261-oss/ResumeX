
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

      {/* AI Resume Assistant */}
      <div className="dashboard-right-content-top">

        <div className="resume-asst">
          <h3>AI Resume Assistant <Sparkles size={17} /></h3>
          <p>Improve your resume with AI</p>
        </div>

        <div className="resume-asst-opt-cont">

          <div className="res-asst-opt">
            <Pencil />
            <span>Enhance descriptions</span>
          </div>

          <div className="res-asst-opt">
            <Lightbulb />
            <span>Get skill suggestions</span>
          </div>

          <div className="res-asst-opt">
            <ChartNoAxesColumn />
            <span>Analyze job match</span>
          </div>

          <div className="res-asst-opt" id="try-asst">
            Try AI Assistant <ArrowRight size={17} />
          </div>

        </div>
      </div>

      {/* Quick Stats */}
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
              <h3>8</h3>
              <p>AI Suggestions</p>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon orange">
              <Smile />
            </div>
            <div>
              <h3>100%</h3>
              <p>Satisfaction</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default DashboardRight
