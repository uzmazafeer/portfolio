import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="pt-24 min-h-screen bg-linear-to-br from-blue-50 to-purple-100 px-6 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl grid md:grid-cols-2 max-w-5xl w-full overflow-hidden">

        {/* Left Side - Info */}
        <div className="bg-gray-800 text-white p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4">
            Let's Talk About Your Project!
          </h2>
          <p className="mb-6 opacity-90">
            Have a project or question? Feel free to contact me.
            I’ll reply as soon as possible.
          </p>

          <div className="space-y-3 text-sm">
            <p>📧 email@example.com</p>
            <p>📞 +92 300 1234567</p>
            <p>📍 Karachi, Pakistan</p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="p-10">
          <h1 className="text-3xl font-bold mb-6 text-center">
            Contact Form
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              name="message"
              rows="4"
              placeholder="Your Message..."
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-white-600 text-black py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Send Message 🚀
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}
