import React, { useState } from "react";

const BookEdit = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you could integrate with an API; for now we just show feedback.
    setSent(true);
    // Reset after a short delay (optional)
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section className="py-12 bg-gray-900 text-white">
      <div className="max-w-2xl mx-auto text-center mb-8">
        <h2 className="text-3xl font-bold">Let's Cut Your Next Project</h2>
        <p className="mt-2 text-gray-300">
          Fill out the form below and I'll get back to you shortly.
        </p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto space-y-4 bg-gray-800 p-6 rounded-xl shadow-lg"
      >
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="projectType" className="block text-sm font-medium mb-1">
            Project Type
          </label>
          <select
            id="projectType"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="" disabled>
              Select a type
            </option>
            <option value="Commercial / Real Estate">Commercial / Real Estate</option>
            <option value="Instagram Reel / YouTube">Instagram Reel / YouTube</option>
            <option value="Short Film">Short Film</option>
            <option value="Event Promo">Event Promo</option>
          </select>
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="text-center">
          <button
            type="submit"
            disabled={sent}
            className={`px-6 py-3 font-semibold rounded shadow-lg transition-all duration-300 
              ${sent ? "bg-green-600 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-500"} 
              text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 
              ${!sent && "hover:shadow-indigo-500/50 hover:scale-105"}`}
          >
            {sent ? "Sent!" : "Send Message"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default BookEdit;
