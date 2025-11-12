import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Paragraph from "./core/typography/Paragraph";
import HeadingFive from "./core/typography/HeadingFive";
import InputField from "./core/formcomponents/InputField";
import PrimaryButton from "./PrimaryButton";
import { Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";

const MyAccount = () => {

    // auth user and login state is called from context 
    const { authUser, login } = useAuth();

    // editing state is create for edit the user deayails
    const [editing, setEditing] = useState(false);

    // validaion logic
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

    // if login user data is not load then show this loading msg or loader
    if (!authUser) {
        return (
            <div className="flex justify-center items-center h-[80vh] text-gray-500">
                Loading your profile...
            </div>
        );
    }

    return (
        <div className=" h-[calc(100%-50px)] py-10">
            <div className="max-w-[600px] mx-auto bg-[#F6F6F6] rounded-md  py-10 my-3 px-[52px]">
                <Paragraph variant="p_two" className="mb-3 text-center text-lg font-semibold">
                    Account
                </Paragraph>
                <HeadingFive className="text-darkgray mb-6 text-center">
                    YOUR PROFILE INFORMATION
                </HeadingFive>

                <Formik
                    initialValues={{
                        fullname: authUser.fullname || "",
                        mobilenumber: authUser.mobilenumber || "",
                        email: authUser.email || "",
                    }}
                    validationSchema={validationSchema}
                    onSubmit={async (values, { setSubmitting, resetForm }) => {
                        try {
                            const res = await axios.put(
                                `http://localhost:3001/users/${authUser.id}`,
                                values
                            );
                            login(res.data);
                            setEditing(false);
                            alert("Profile updated successfully!");
                        } catch (err) {
                            alert("Error: " + (err.response?.data || err.message));
                        } finally {
                            setSubmitting(false);
                        }
                    }}
                    enableReinitialize={true}
                >
                    {({
                        values,
                        errors,
                        touched,
                        handleChange,
                        handleBlur,
                        handleSubmit,
                        isSubmitting,
                        isValid,
                        dirty,
                        resetForm,
                    }) => (
                        <form onSubmit={handleSubmit}>
                            {/* if not editing is false then show this details */}
                            {!editing ? (
                                <>
                                    <Paragraph variant="p_two" className="mb-2">
                                        <strong>Full Name:</strong> {authUser.fullname || "N/A"}
                                    </Paragraph>
                                    <Paragraph variant="p_two" className="mb-2">
                                        <strong>Mobile:</strong> {authUser.mobilenumber || "N/A"}
                                    </Paragraph>
                                    <Paragraph variant="p_two" className="mb-6">
                                        <strong>Email:</strong> {authUser.email}
                                    </Paragraph>
                                    <PrimaryButton
                                        btnText="Edit Profile"
                                        type="button"
                                        className="w-full"
                                        onClick={() => setEditing(true)}
                                    />
                                </>
                            ) : (
                                <>
                                    {/* if editing is true then display this fileds so ser can edit the datails */}
                                    <InputField
                                        id="fullname"
                                        name="fullname"
                                        label="Full Name"
                                        value={values.fullname}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholderText="Enter your name"
                                        isImportant={true}
                                        error={touched.fullname && errors.fullname}
                                        touched={touched.fullname}
                                    />
                                    <InputField
                                        id="mobilenumber"
                                        name="mobilenumber"
                                        label="Mobile Number"
                                        value={values.mobilenumber}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholderText="Enter your mobile number"
                                        isImportant={true}
                                        error={touched.mobilenumber && errors.mobilenumber}
                                        touched={touched.mobilenumber}
                                    />
                                    <InputField
                                        id="email"
                                        name="email"
                                        label="Email"
                                        value={values.email}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholderText="Enter your email"
                                        isImportant={true}
                                        error={touched.email && errors.email}
                                        touched={touched.email}
                                    />

                                    <div className="flex gap-4 mt-6">
                                        <PrimaryButton
                                            btnText={isSubmitting ? "Saving..." : "Save Changes"}
                                            type="submit"
                                            disabled={isSubmitting || !isValid || !dirty}
                                        />
                                        <button
                                            type="button"
                                            className="bg-gray-300 text-darkgray rounded-md px-6 py-3 font-medium hover:bg-gray-400 transition"
                                            onClick={() => {
                                                resetForm();
                                                setEditing(false);
                                            }}
                                            disabled={isSubmitting}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </>
                            )}
                        </form>
                    )}
                </Formik>
            </div>
        </div>
    );
};

export default MyAccount;