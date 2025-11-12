import React from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import Paragraph from "../../components/core/typography/Paragraph";
import HeadingFive from "../../components/core/typography/HeadingFive";
import InputField from "../../components/core/formcomponents/InputField";
import PrimaryButton from "../../components/PrimaryButton";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import AuthLayout from "./AuthLayout";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  // validation logic is here for email field
  const validationSchema = Yup.object({
    email: Yup.string()
      .required("Email is required")
      .email("Enter valid email address"),
  });

  return (

    // we wrap our login and  register component in this so our left hand side content stay consistent
    <AuthLayout title="Welcome Back!">
      <div className="w-full rounded-md bg-[#F6F6F6] py-10 px-[52px]">
        <Paragraph variant="p_two" className="mb-3">
          Login
        </Paragraph>
        <HeadingFive className="text-[#363636] mb-6">
          PLEASE LOGIN TO CONTINUE
        </HeadingFive>

        {/* we use formik 3rd party package to handle the form with validation logic */}
        <Formik

          // initial value are given here 
          initialValues={{ email: "" }}

          // validation logic call here
          validationSchema={validationSchema}

          // here we write the logic about submit 
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              const res = await axios.get("http://localhost:3001/users");
              const user = res.data.find((u) => u.email === values.email);

              // if user data not found in the db.json then give this alert msg
              if (!user) {
                alert("Email not found. Please register first.");
                setSubmitting(false);
                return;
              }

              // login user store in context store
              login(user);
              alert("Login successful!");

              // if success then user redirects to home
              navigate("/home");

            } catch (err) {

              alert("Error: " + err.message);

            } finally {

              setSubmitting(false);
              resetForm();

            }
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            isSubmitting,
          }) => (
            <form onSubmit={handleSubmit}>
              {/* here i used custom input field so i can use in my whole project */}
              <InputField
                id="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholderText="Enter your email address"
                label="Email Address"
                isImportant={true}
                error={errors.email}
                touched={touched.email}
              />

              {/* here i call my custom button so i can reuse anywhere in thsi project*/}
              <PrimaryButton
                btnText="Login"
                type="submit"
                disabled={isSubmitting}
                className="mt-8"
              />
            </form>
          )}
        </Formik>

        <Paragraph
          variant="p_two"
          className="text-[#363636] mt-2.5 mb-6 text-center"
        >
          By continuing, you agree to Trawell’s{" "}

          <span className="text-[#F59635] cursor-pointer">
            Terms of Service
          </span>{" "}

          and acknowledge you've read our{" "}

          <span className="text-[#F59635] cursor-pointer">
            Privacy Policy
          </span>.

        </Paragraph>

        <Paragraph variant="p_two" className="text-gray400 text-center">

          Don’t have an account?{" "}

          <Link
            to="/register"
            className="text-[#F59635] cursor-pointer"
          >
            Register
          </Link>

        </Paragraph>

      </div>
    </AuthLayout>
  );
};

export default Login;
