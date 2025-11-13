
import React from "react";

export default function Contact() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Contact Us</h2>
      <form className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-2 rounded border" />
        <input type="email" placeholder="Your Email" className="w-full p-2 rounded border" />
        <textarea placeholder="Message" className="w-full p-2 rounded border" rows="4"></textarea>
        <button type="button" className="bg-accent px-4 py-2 rounded text-white hover:bg-secondary">Send</button>
      </form>
    </section>
  );
}
