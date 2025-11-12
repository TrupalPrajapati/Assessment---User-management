import React from "react";
import Paragraph from "../../components/core/typography/Paragraph";
import HeadingFive from "../../components/core/typography/HeadingFive";
import InputField from "../../components/core/formcomponents/InputField";
import PrimaryButton from "../../components/PrimaryButton";
import { Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";

const Register = () => {
  const navigate = useNavigate();

  // validation logic
  const validationSchema = Yup.object({
    fullname: Yup.string()
      .required("Full name is required")
      .min(3, "Name must be at least 3 characters"),
    mobilenumber: Yup.string()
      .required("Mobile number is required")
      .matches(/^[0-9]{10}$/, "Enter valid 10-digit mobile number"),
    email: Yup.string()
      .required("Email is required")
      .email("Enter valid email address"),
  });

  return (
    <AuthLayout title="Join the Journey!">
    <div className="w-full rounded-md bg-[#F6F6F6] py-10 px-[52px]">

      <Paragraph variant="p_two" className="mb-3">
        Register
      </Paragraph>
      <HeadingFive className="text-[#363636] mb-6">
        CREATE YOUR ACCOUNT
      </HeadingFive>

      <Formik

        // initial values of the input fields
        initialValues={{
          fullname: "",
          mobilenumber: "",
          email: "",
        }}

        // validation logic call
        validationSchema={validationSchema}

        // onsubmit logic 
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          try {
            const response = await axios.get("http://localhost:3001/users");
            const existingUser = response.data.find(
              (u) => u.email === values.email
            );

            // if user already register then display this aleart
            if (existingUser) {
              alert("This email is already registered. Please login.");
              setSubmitting(false);
              return;
            }

            // post the data to db.json
            await axios.post("http://localhost:3001/users", values);
            alert("Registration successful! Please login.");
            resetForm();
            navigate("/");
          } catch (error) {
            console.error("Error during registration:", error);
            alert("Error registering user: " + error.message);
          } finally {
            setSubmitting(false);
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
            <InputField
              id="fullname"
              name="fullname"
              value={values.fullname}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholderText="Enter your full name"
              label="Full Name"
              isImportant={true}
              error={errors.fullname}
              touched={touched.fullname}
            />

            <InputField
              id="mobilenumber"
              name="mobilenumber"
              value={values.mobilenumber}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholderText="Enter your mobile number"
              label="Mobile Number"
              isImportant={true}
              error={errors.mobilenumber}
              touched={touched.mobilenumber}
            />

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

            <Paragraph
              variant="p_two"
              className="text-gray300 mt-2 mb-8"
            >
              Register with your email and mobile number to continue.
            </Paragraph>

            <PrimaryButton
              btnText="Register"
              type="submit"
              disabled={isSubmitting}
            />
          </form>
        )}
      </Formik>

      <Paragraph
        variant="p_two"
        className="text-[#363636] mt-2.5 mb-6 text-center"
      >
        By registering, you agree to Trawell’s{" "}
        <span className="text-[#F59635] cursor-pointer">Terms of Service</span> and
        acknowledge you've read our{" "}
        <span className="text-[#F59635] cursor-pointer">Privacy Policy</span>.
      </Paragraph>
      <Paragraph variant="p_two" className="text-gray400 text-center">
        Already have an account?{" "}
        <Link to="/" className="text-[#F59635] cursor-pointer">
          Login
        </Link>
      </Paragraph>
    </div>
    </AuthLayout>
  );
};

export default Register;
