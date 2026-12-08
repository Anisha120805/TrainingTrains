import { useState } from "react";

import {
  Send,
  LoaderCircle,
} from "lucide-react";

import { submitEnquiry } from "../services/firestoreService";

const courses = [
  "Full Stack Development",
  "Data Science",
  "Cloud Computing",
  "Database Management",
  "UI/UX Design",
  "Programming Fundamentals",
];

const EnquiryForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Enter a valid email.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (
      !/^[6-9]\d{9}$/.test(form.phone.trim())
    ) {
      newErrors.phone =
        "Enter a valid 10-digit Indian phone number.";
    }

    if (!form.course) {
      newErrors.course = "Please select a course.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });

    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");

    if (!validate()) {
      return;
    }

    try {
      setLoading(true);

      await submitEnquiry(form);

      setSuccess(
        "Your enquiry has been submitted successfully. We will contact you soon."
      );

      setForm({
        name: "",
        email: "",
        phone: "",
        course: "",
        message: "",
      });
    } catch (error) {
      console.error(error);

      alert(
        "Unable to submit your enquiry. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="enquiry-form"
      onSubmit={handleSubmit}
    >
      <div className="form-header">
        <h2>Send an Enquiry</h2>
        <p>
          Tell us what you want to learn. Our team will
          contact you soon.
        </p>
      </div>

      {success && (
        <div className="success-message">
          {success}
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label>Full Name *</label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your full name"
          />

          {errors.name && (
            <small>{errors.name}</small>
          )}
        </div>

        <div className="form-group">
          <label>Email *</label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="student@gmail.com"
          />

          {errors.email && (
            <small>{errors.email}</small>
          )}
        </div>

        <div className="form-group">
          <label>Phone Number *</label>

          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="9876543210"
            maxLength="10"
          />

          {errors.phone && (
            <small>{errors.phone}</small>
          )}
        </div>

        <div className="form-group">
          <label>Course *</label>

          <select
            name="course"
            value={form.course}
            onChange={handleChange}
          >
            <option value="">
              Select a course
            </option>

            {courses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>

          {errors.course && (
            <small>{errors.course}</small>
          )}
        </div>

        <div className="form-group full">
          <label>Message</label>

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us about your requirement..."
            rows="5"
          />
        </div>
      </div>

      <button
        className="primary-btn submit-btn"
        type="submit"
        disabled={loading}
      >
        {loading ? (
          <>
            <LoaderCircle className="spin" size={18} />
            Submitting...
          </>
        ) : (
          <>
            Submit Enquiry
            <Send size={18} />
          </>
        )}
      </button>
    </form>
  );
};

export default EnquiryForm;