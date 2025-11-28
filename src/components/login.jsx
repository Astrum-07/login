import React from "react";
import { Link } from "react-router-dom";
import { Form, Input, Checkbox, Button, ConfigProvider, Carousel } from "antd";
import {
  GoogleOutlined,
  AppleFilled,
  FacebookFilled,
  LockOutlined,
} from "@ant-design/icons";

import Logo from "../assets/img/log.png"
import Img1 from "../assets/img/img1.png";
import Img2 from "../assets/img/img2.png";
import Img3 from "../assets/img/img1.png"; 

const slides = [
  { id: 1, image: Img1 },
  { id: 2, image: Img2 },
  { id: 3, image: Img3 },
];

const Login = () => {
  const onFinish = (values) => {
    console.log("Success:", values);
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#4F46E5",
          borderRadius: 8,
          fontFamily: "Inter, sans-serif",
        },
        components: {
          Input: { paddingBlock: 12 },
          Button: { controlHeight: 48 },
          Carousel: {
            dotWidth: 8,
            dotActiveWidth: 24,
            dotHeight: 8,
          },
        },
      }}
    >
      <div className="min-h-screen flex items-center justify-center bg-white font-sans">
        <div className="w-full max-w-7xl flex flex-col md:flex-row h-screen md:h-[800px] overflow-hidden shadow-2xl md:rounded-3xl">
          <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white z-10">
            <div className="flex items-center gap-2 mb-8">
          <img src={Logo} alt="" />
              <span className="text-xl font-bold text-gray-800">Your Logo</span>
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-2">Login</h1>
            <p className="text-gray-500 mb-8">
              Login to access your travelwise account
            </p>

            <Form
              name="login"
              layout="vertical"
              initialValues={{ remember: true }}
              onFinish={onFinish}
              requiredMark={false}
            >
              <Form.Item
                label={<span className="text-gray-600 font-medium">Email</span>}
                name="email"
                rules={[
                  { required: true, message: "Please input your email!" },
                  { type: "email", message: "Invalid email!" },
                ]}
              >
                <Input placeholder="john.doe@gmail.com" size="large" />
              </Form.Item>

              <Form.Item
                label={<span className="text-gray-600 font-medium">Password</span>}
                name="password"
                rules={[{ required: true, message: "Please input your password!" }]}
              >
                <Input.Password
                  placeholder="•••••••••••••••••••••"
                  size="large"
                  iconRender={() => <LockOutlined />}
                />
              </Form.Item>

              <div className="flex justify-between items-center mb-6">
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox className="text-gray-600">Remember me</Checkbox>
                </Form.Item>
                <Link to="/forgot-password" className="text-red-400 hover:text-red-500 font-medium">
                  Forgot Password
                </Link>
              </div>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  className="bg-indigo-600 hover:bg-indigo-500 font-semibold text-lg shadow-md"
                >
                  Login
                </Button>
              </Form.Item>
            </Form>

            <div className="text-center mb-6">
              <span className="text-gray-600">Don’t have an account? </span>
              <Link to="/singup" className="text-red-400 hover:text-red-500 font-medium">
                Sign up
              </Link>
            </div>

            <div className="relative flex py-2 items-center mb-6">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink mx-4 text-gray-400 text-sm">Or login with</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <div className="flex gap-4 justify-between">
              <button className="flex-1 border border-indigo-200 rounded-lg p-3 flex justify-center items-center hover:bg-gray-50 transition">
                <FacebookFilled className="text-blue-600 text-xl" />
              </button>
              <button className="flex-1 border border-indigo-200 rounded-lg p-3 flex justify-center items-center hover:bg-gray-50 transition">
                <GoogleOutlined className="text-red-500 text-xl" />
              </button>
              <button className="flex-1 border border-indigo-200 rounded-lg p-3 flex justify-center items-center hover:bg-gray-50 transition">
                <AppleFilled className="text-black text-xl" />
              </button>
            </div>
          </div>

          <div className="hidden md:block w-1/2 bg-indigo-50 relative">
            <Carousel autoplay autoplaySpeed={3000} className="h-full w-full custom-carousel">
              {slides.map((slide) => (
                <div key={slide.id}>
                  <div className="h-[800px] flex flex-col items-center justify-center p-10 relative">
                    <div className="absolute top-20 right-20 w-20 h-20 bg-blue-200 rounded-full blur-2xl opacity-50"></div>
                    <div className="absolute bottom-20 left-20 w-32 h-32 bg-purple-200 rounded-full blur-2xl opacity-50"></div>
                    
                    <div className="relative z-10 transform hover:scale-105 transition duration-500">
                      <img  
                        src={slide.image} 
                        alt="Slide" 
                        className="w-[400px]   object-contain drop-shadow-2xl"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>
            
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default Login;