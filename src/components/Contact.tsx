
function Contact() {
  return (
    <section
      id="contact"
      className="min-h-[80vh] scroll-mt-24 flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-2xl mx-auto text-center">

        <p className="text-teal-300 text-lg mb-5">
  06. What's Next?
</p>

        <h2 className="text-5xl md:text-6xl font-bold mb-8">
          Get In Touch
        </h2>

        <p className="text-slate-400 text-lg leading-relaxed mb-10">
          I'm open to software engineering opportunities,
          internships, collaborations and exciting projects.
          Feel free to reach out!
        </p>

        <a
          href="mailto:samarpitmule010@gmail.com"
          className="inline-block border border-teal-300 text-teal-300 px-8 py-4 rounded-lg hover:bg-teal-300/10 transition"
        >
          Say Hello ↗
        </a>

        <p className="text-slate-400 mt-6 break-all">
          samarpitmule010@gmail.com
        </p>

        <div className="flex flex-wrap justify-center gap-8 mt-10">

          <a
            href="https://github.com/samarpit-18"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-teal-300"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/samarpitmuley/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-teal-300"
          >
            LinkedIn ↗
          </a>

        </div>

      </div>
    </section>
  )
}

export default Contact
