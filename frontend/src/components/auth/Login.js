import React from 'react';
import { Header } from '../Header'
import loopImg from '../../images/loop2earn.png';
import lockIcon from '../../images/lock-01.png'
import userIcon from '../../images/user-02.png'
import frame1Icon from '../../images/Frame1.svg'
import frame2Icon from '../../images/Frame2.svg'
import frame3Icon from '../../images/Frame3.svg'
import frame4Icon from '../../images/Frame4.svg'
import { Link } from 'react-router-dom';
import TextField from '../form-controls/TextField';

export const Login = () => {
  return (
    <div className="container">
      <Header />
      <div className='left-panel login-left-panel'>
        <div className="loop2earn">
          <img src={loopImg} alt="Loop image " />
        </div>
      </div>
      <div className="right-panel">
        <div className='form-container'>
          <h1 className='title'>Welcome Back</h1>
          <div className="content">
            Go ahead and log in. Get acces to your incredible account!
          </div>
          <form id="loginForm" className='form-content'>
            <div className="form-group">
              <TextField iconSrc={userIcon} placeholder={"Username"} />
              <TextField iconSrc={lockIcon} placeholder={"Password"} type={"password"} />
              <button className="form-control btn btn-login btn-submit" type='submit'>Log In</button>
              <button className="form-control btn btn-reset" type='submit'>I forget my password</button>
            </div>
          </form>
        </div>
        <div className='footer'>
          <div className='footer-container'>
            <Link className='link-item google-link' to="https://www.google.com.hk/"><img src={frame1Icon} alt="" /></Link>
            <Link className='link-item firefox-link' to="http://firefox.com/"><img src={frame2Icon} alt="" /></Link>
            <Link className='link-item instagram-link' to="http://instagram.com/"><img src={frame4Icon} alt="" /></Link>
            <Link className='link-item' to="#"><img className='link-icon' src={frame3Icon} alt="" /></Link>
          </div>
        </div>
      </div>
    </div>
  )
}
