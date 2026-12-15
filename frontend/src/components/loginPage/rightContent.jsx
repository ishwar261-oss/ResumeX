import React from 'react'
import loginRight_image1 from '../../assets/login-page-img1.png'
const RightContent = () => {
  return (
    <div className='loginPage-right'>
        <div className='loginPg-right-top'>
            <h1><span id='right-login-title'>Build Your<br />Professional Resume <br />with </span><span id='resumeX-span'>ResumeX</span></h1>
            <h3><span id='bottom-heading-span'>Create. Customize .Get Hired</span></h3>
        </div>
        <div className='loginPg-right-bottom'>
            <div><img src={loginRight_image1} alt="" /></div>
        </div>
    </div>
  )
}

export default RightContent;