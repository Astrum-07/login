import React from "react";
import { Link } from "react-router-dom";
import { Form, Input, Checkbox, Button, ConfigProvider, Carousel } from "antd";
import {
  GoogleOutlined,
  AppleFilled,
  FacebookFilled,
  LockOutlined,
} from "@ant-design/icons";

import Logo from "../../assets/img/log.png"
import Img1 from "../../assets/img/img2.png"; 
import Img2 from "../../assets/img/img1.png";
import Img3 from "../../assets/img/img2.png";

const slides = [
  { id: 1, image: Img1 },
  { id: 2, image: Img2 },
  { id: 3, image: Img3 },
];

const Signup = () => {
  const onFinish = (values) => {
    console.log("Signup Success:", values);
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
      <div className="min-h-screen flex items-center justify-center bg-white font-sans p-4">
        <div className="w-full max-w-7xl flex flex-col md:flex-row h-auto md:h-[850px] overflow-hidden shadow-2xl md:rounded-3xl">
          
         
          <div className="hidden md:block w-1/2 bg-indigo-50 relative">
            <Carousel autoplay autoplaySpeed={3000} className="h-full w-full custom-carousel">
              {slides.map((slide) => (
                <div key={slide.id}>
                  <div className="h-[850px] flex flex-col items-center justify-center p-10 relative">

                    <div className="absolute top-20 left-20 w-24 h-24 bg-purple-300 rounded-full blur-2xl opacity-60"></div>
                    <div className="absolute bottom-40 right-20 w-32 h-32 bg-indigo-300 rounded-full blur-2xl opacity-60"></div>
                    

                    <div className="relative z-10 transform hover:scale-105 transition duration-500">
                      <img 
                        src={slide.image} 
                        alt="Signup Slide" 
                        className="w-[400px]  h-auto object-contain drop-shadow-2xl"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>


        
          </div>


          <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white z-10 overflow-y-auto">
            

            <div className="flex justify-end mb-6">
               <div className="flex items-center gap-2">
               <img src={Logo} alt="" />
                <span className="text-xl font-bold text-gray-800">Your Logo</span>
               </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">Sign up</h1>
            <p className="text-gray-500 mb-8">
              Let’s get you all set up so you can access your personal account.
            </p>

            <Form
              name="signup"
              layout="vertical"
              onFinish={onFinish}
              requiredMark={false}
              scrollToFirstError
            >

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                <Form.Item
                  label="First Name"
                  name="firstname"
                  rules={[{ required: true, message: "Required" }]}
                >
                  <Input placeholder="john" size="large" />
                </Form.Item>

                <Form.Item
                  label="Last Name"
                  name="lastname"
                  rules={[{ required: true, message: "Required" }]}
                >
                  <Input placeholder="doe" size="large" />
                </Form.Item>
              </div>


              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    { required: true, message: "Required" },
                    { type: "email", message: "Invalid email" },
                  ]}
                >
                  <Input placeholder="john.doe@gmail.com" size="large" />
                </Form.Item>

                <Form.Item
                  label="Phone Number"
                  name="phone"
                  rules={[{ required: true, message: "Required" }]}
                >
                  <Input placeholder="+1 123 456 7890" size="large" />
                </Form.Item>
              </div>


              <Form.Item
                label="Password"
                name="password"
                rules={[{ required: true, message: "Required" }]}
              >
                <Input.Password
                  placeholder="•••••••••••••••••••••"
                  size="large"
                  iconRender={() => <LockOutlined />}
                />
              </Form.Item>


              <Form.Item
                label="Confirm Password"
                name="confirm"
                dependencies={['password']}
                hasFeedback
                rules={[
                  { required: true, message: 'Please confirm your password!' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('The passwords do not match!'));
                    },
                  }),
                ]}
              >
                <Input.Password
                  placeholder="•••••••••••••••••••••"
                  size="large"
                  iconRender={() => <LockOutlined />}
                />
              </Form.Item>


              <Form.Item
                name="agreement"
                valuePropName="checked"
                rules={[
                  {
                    validator: (_, value) =>
                      value ? Promise.resolve() : Promise.reject(new Error('Should accept agreement')),
                  },
                ]}
              >
                <Checkbox className="text-gray-600">
                  I agree to all the <span className="text-red-400 font-medium">Terms</span> and <span className="text-red-400 font-medium">Privacy Policies</span>
                </Checkbox>
              </Form.Item>


              <Form.Item className="mb-4">
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  className="bg-indigo-600 hover:bg-indigo-500 font-semibold text-lg shadow-lg"
                >
                  Create account
                </Button>
              </Form.Item>
            </Form>


            <div className="text-center mb-6">
              <span className="text-gray-600">Already have an account? </span>
              <Link to="/login" className="text-red-400 hover:text-red-500 font-medium">
                Login
              </Link>
            </div>


            <div className="relative flex py-2 items-center mb-6">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink mx-4 text-gray-400 text-sm">Or Sign up with</span>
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
        </div>
      </div>
    </ConfigProvider>
  );
};

export default Signup;