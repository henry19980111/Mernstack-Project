import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from '../Header'
import { useForm } from "react-hook-form";
import loopImg from '../../images/loop2earn.png';
import mailIcon from '../../images/mail.png'
import phoneIcon from '../../images/phone.png'
import userIcon from '../../images/user-02.png'
import frame1Icon from '../../images/Frame1.svg'
import frame2Icon from '../../images/Frame2.svg'
import frame3Icon from '../../images/Frame3.svg'
import frame4Icon from '../../images/Frame4.svg'
import { Link } from 'react-router-dom';
import './Signup.css';
import TextField from './../form-controls/TextField';


export const Signup = () => {
  useEffect(() => {
    axios.get("http://localhost:5000/api/data")
      .then(res => console.log(res.data))
      .catch(err => console.error(err));
  }, []);

  const [username, setUsername] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [phone, setPhone] = useState();
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    await fetch("http://localhost:5000/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });
  };

  return (
    <div className="container signup-container">
      <Header />
      <div className='left-panel'>
        <div className="loop2earn">
          <img src={loopImg} alt="Loop image " />
        </div>
      </div>
      <div className="right-panel">
        <div className='form-container'>
          <h1 className='title'>Create Account</h1>
          <p className="content">
            Provide necessary information to proceed with registration or sign up with social media
          </p>
          <form id="signupForm" className='form-content' onSubmit={handleSubmit(onSubmit)} >
            <div>
              <div className="form-group">
                <TextField iconSrc={userIcon} placeholder={"Username"} {...register("username")} />
                <TextField iconSrc={mailIcon} placeholder={"Email"} type={"email"} {...register("email")} />
                <TextField iconSrc={phoneIcon} placeholder={"Phone number (Original)"} type={"number"} {...register("phone")} />
                <button className="form-control btn btn-submit" type='submit' >Proceed</button>
                <button className="form-control btn btn-reset" type='submit'>I already have an account</button>
              </div>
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
