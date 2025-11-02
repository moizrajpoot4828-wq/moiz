export default function Contact() {
  return (
    <section className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-6">Contact Me</h2>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          className="w-full p-2 border rounded-md"
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded-md"
          required
        />
        <textarea
          placeholder="Message"
          className="w-full p-2 border rounded-md"
          rows={5}
          required
        />
        <button
          type="submit"
          className="bg-gray-900 text-white px-4 py-2 rounded-md hover:bg-gray-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

