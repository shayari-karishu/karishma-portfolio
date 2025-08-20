import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import ScrollToTop from "./components/ScrollToTop";
import { Linkedin, Instagram, Code2, Mail, Phone, ArrowRight, Download, ExternalLink } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add("scroll-smooth");
  }, []);

  const form = useRef(null);
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_37ib7zh",
        "template_43x2wd9",
        form.current,
        "hTOLuw_OsiqnTfyQc"
      )
      .then(
        () => {
          setStatus("✅ Message sent. Thank you!");
          form.current.reset();
        },
        () => setStatus("❌ Failed to send. Please try again.")
      );
  };

  const SectionTitle = ({title, subtitle}) => (
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold gradient-text" style={{fontFamily: "var(--font-heading)"}}>{title}</h2>
      {subtitle && <p className="mt-2 text-slate-600" style={{fontFamily:"var(--font-body)"}}>{subtitle}</p>}
      <div className="underline-grad" />
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* NAV */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#home" className="font-bold" style={{fontFamily:"var(--font-heading)"}}>
            Karishma <span className="gradient-text">Shaik</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm" style={{fontFamily:"var(--font-body)"}}>
            {["Home","About","Skills","Projects","Achievements","Leadership","Poetry","Contact"].map((t)=>(
              <a key={t} href={"#"+t.toLowerCase()} className="relative px-1 py-2 hover:text-purple-700 transition group">
                <span>{t}</span>
                <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-gradient-to-r from-purple-500 to-orange-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>
          <a href="/resume.pdf" download className="hidden md:inline-flex btn-grad rounded-xl text-sm">
            <Download className="w-4 h-4 mr-2" /> Download Resume
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#f3e8ff,transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center py-20 md:py-28">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}}>
            <h1 className="text-4xl md:text-6xl font-bold mb-3" style={{fontFamily:"var(--font-heading)"}}>Karishma Shaik</h1>
            <p className="text-lg md:text-xl text-slate-700" style={{fontFamily:"var(--font-body)"}}>Web Developer & Aspiring Author</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-grad rounded-xl">View Projects <ArrowRight className="ml-2 w-4 h-4"/></a>
              <a href="#contact" className="inline-flex items-center px-4 py-2 rounded-xl border border-purple-300 text-purple-700 hover:bg-purple-50 transition">Contact Me</a>
            </div>
          </motion.div>
          <motion.div className="flex justify-center md:justify-end" initial={{opacity:0, scale:.95}} whileInView={{opacity:1, scale:1}} viewport={{once:true}} transition={{duration:.6}}>
            <div className="relative">
              <div className="absolute inset-0 rounded-full p-1 bg-gradient-to-r from-purple-500 to-orange-500 blur-sm" />
              <img
                src="/profile.png"
                alt="Karishma profile"
                loading="lazy"
                className="relative w-60 h-60 md:w-72 md:h-72 object-cover rounded-full bg-white shadow-xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle title="About Me" />
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div className="card p-7" variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}}>
              <p className="text-slate-700 leading-relaxed" style={{fontFamily:"var(--font-body)"}}>
                I am <strong>Karishma Shaik</strong>, a B.Tech CSE student at <strong>SR University</strong>, enrolled in the
                <strong> CSE IEP</strong> (International Education Program) covering <strong>finance</strong> and <strong>psychology</strong> along with core engineering. I hold a <strong>9.8/10 GPA</strong>.
              </p>
              <p className="mt-4 text-slate-700" style={{fontFamily:"var(--font-body)"}}>
                I’ve led multiple student teams in competitions, write poetry to empower women, and I’m working on my first book. I’m a core committee member of <strong>LMCC</strong>, fluent in <strong>English</strong>, <strong>Telugu</strong>, and <strong>Hindi</strong>, and I love exploring cultures through entertainment.
              </p>
            </motion.div>
            <motion.div className="grid gap-6" variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}}>
              <div className="card p-6">
                <h3 className="font-semibold mb-2" style={{fontFamily:"var(--font-heading)"}}>At a glance</h3>
                <ul className="list-disc pl-5 space-y-1 text-slate-700" style={{fontFamily:"var(--font-body)"}}>
                  <li>SR University · B.Tech CSE · GPA 9.8/10</li>
                  <li>CSE IEP: Finance & Psychology tracks</li>
                  <li>Leadership: Led multiple competition teams</li>
                  <li>Poet & soon-to-be author</li>
                </ul>
              </div>
              <div className="card p-6 flex items-center gap-3">
                <Code2 className="w-5 h-5 text-purple-600" />
                <p className="text-slate-700" style={{fontFamily:"var(--font-body)"}}>Fluent in English · Telugu · Hindi</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-20 bg-gradient-to-b from-white to-purple-50/70">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle title="Skills" subtitle="Technical depth and human-centered strengths" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Programming Languages", items: "C · C++ · Python · Java" },
              { title: "Web Development", items: "HTML · CSS · JavaScript" },
              { title: "Core CS", items: "Problem Solving · Algorithms · DBMS" },
              { title: "Project Development", items: "Hardware Prototyping · Web Platforms · Quick Learner" },
              { title: "Creative & Interpersonal", items: "Creative Thinking · Empathy & Storytelling" },
              { title: "Professional", items: "Leadership · Time Management · Communication" },
            ].map((c) => (
              <div key={c.title} className="card p-6">
                <h4 className="font-semibold mb-2" style={{fontFamily:"var(--font-heading)"}}>{c.title}</h4>
                <p className="text-slate-700" style={{fontFamily:"var(--font-body)"}}>{c.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle title="Projects" subtitle="Impactful ideas turned into prototypes and products" />
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card p-6">
              <img src="/assets/dilse.png" alt="Dilse project" loading="lazy" className="rounded-xl mb-4 aspect-[16/9] object-cover bg-slate-100"/>
              <h3 className="text-xl font-semibold" style={{fontFamily:"var(--font-heading)"}}>Dilse — Marketplace for Differently-Abled Artisans</h3>
              <p className="mt-2 text-slate-700" style={{fontFamily:"var(--font-body)"}}>
                An online platform to help differently-abled artisans sell handcrafted items and connect with community.
                Built with PHP, JavaScript, HTML, and CSS.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 items-center">
                <a href="https://1drv.ms/p/c/22b09b8616fbd183/EX4NjaROHfpOtyvpbf3EcC8BUCrKepm4EEkdOGEvJ_AQ0g?e=7rTVAm" target="_blank" rel="noreferrer" className="btn-grad rounded-xl">
                  <ExternalLink className="w-4 h-4 mr-2"/> View Presentation
                </a>
                <span className="text-sm text-purple-800 bg-purple-50 px-3 py-1 rounded-full border">Top 5 · Startup Ventura ’25</span>
              </div>
            </div>

            <div className="card p-6">
              <img src="/assets/lotus.png" alt="Lotus Public Toilet" loading="lazy" className="rounded-xl mb-4 aspect-[16/9] object-cover bg-slate-100"/>
              <h3 className="text-xl font-semibold" style={{fontFamily:"var(--font-heading)"}}>Lotus Public Toilet — Sustainable Design</h3>
              <p className="mt-2 text-slate-700" style={{fontFamily:"var(--font-body)"}}>
                A lotus-shaped public toilet concept focused on hygiene, aesthetics, and accessibility. Powered by satellite-linked solar energy for sustainability.
              </p>
              <div className="mt-4">
                <a href="https://1drv.ms/p/c/22b09b8616fbd183/EYPR-xaGm7AggCLHDQAAAAABosJc3xGkkmnT7-yV6awTBQ?e=tgBein" target="_blank" rel="noreferrer" className="btn-grad rounded-xl">
                  <ExternalLink className="w-4 h-4 mr-2"/> View Presentation
                </a>
              </div>
            </div>

            <div className="card p-6 md:col-span-2">
              <div className="grid md:grid-cols-2 gap-6 items-center">
                <div>
                  <h3 className="text-xl font-semibold" style={{fontFamily:"var(--font-heading)"}}>AI-Powered Cloud Kitchen — Ideation Camp 2.0</h3>
                  <p className="mt-2 text-slate-700" style={{fontFamily:"var(--font-body)"}}>
                    Integrating AI for demand prediction, waste reduction, and better customer experience in cloud kitchens. Proposed and presented at Ideation Camp 2.0.
                  </p>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-purple-50 to-orange-50 p-6 border">
                  <p className="text-sm text-slate-700" style={{fontFamily:"var(--font-body)"}}>
                    Concept mockups & flow diagrams available on request.
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <a href="#" className="btn-grad rounded-xl"><ExternalLink className="w-4 h-4 mr-2"/> View Project</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" className="py-20 bg-gradient-to-b from-white to-orange-50/60">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle title="Achievements & Certifications" />
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "41-Day Coding Challenge — Completed",
              "ADWAR (Marketing) — Winner for unique advertisement",
              "Ideation Camp 2.0 (SRIX) — Participation Certification",
              "Startup Ventura ’25 — Top 5 with Dilse",
              "Poetry Competition — Winner",
              "Aspire Leadership Program — Cohort 4 Certification",
              "PGDCA — Certified",
              "SRUMUN ’24 — Delegate of Ukraine (Participation)"
            ].map((t)=>(
              <div key={t} className="card p-5 flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-purple-500 to-orange-500" />
                <p className="text-slate-700" style={{fontFamily:"var(--font-body)"}}>{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section id="leadership" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle title="Leadership & Volunteering" />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: "Core Committee Member — LMCC", d: "Event organization, communication, student engagement." },
              { t: "University Disciplinary Committee — Volunteer", d: "Supported campus discipline and administration." },
              { t: "Competition Team Lead", d: "Led multiple student teams in coding and ideation events." }
            ].map(i=>(
              <div key={i.t} className="card p-6">
                <h4 className="font-semibold" style={{fontFamily:"var(--font-heading)"}}>{i.t}</h4>
                <p className="mt-2 text-slate-700" style={{fontFamily:"var(--font-body)"}}>{i.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POETRY */}
      <section id="poetry" className="py-20 bg-gradient-to-b from-purple-600 to-orange-500 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle title="Poetry & Writing" subtitle="Words for empowerment and self-expression" />
          <div className="card p-7 bg-white/10 border-white/20 text-white">
            <ul className="list-disc pl-5 space-y-2" style={{fontFamily:"var(--font-body)"}}>
              <li>Upcoming Author — first poetry book <em>(Title TBA)</em>.</li>
              <li>Poetry Competition — Winner.</li>
              <li>Active Poetry Page — regularly share poems and edits on social media.</li>
              <li>Themes: Empowerment, emotions, cultural reflections, storytelling.</li>
            </ul>
            <div className="mt-4">
              <a href="https://www.instagram.com/she_poems" target="_blank" rel="noreferrer" className="btn-grad rounded-xl">Visit Instagram</a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle title="Get in Touch" />
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card p-6">
              <div className="space-y-3" style={{fontFamily:"var(--font-body)"}}>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-purple-700"/><a href="mailto:karishmashaik1982@gmail.com" className="hover:underline">karishmashaik1982@gmail.com</a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-purple-700"/><a href="tel:+918074549962" className="hover:underline">+91 80745 49962</a>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a href="https://www.linkedin.com/in/karishma-shaik-b0223a2a4" target="_blank" rel="noreferrer" className="btn-grad rounded-xl"><Linkedin className="w-4 h-4 mr-2"/>LinkedIn</a>
                  <a href="https://www.hackerrank.com/profile/karishmashaik194" target="_blank" rel="noreferrer" className="btn-grad rounded-xl"><Code2 className="w-4 h-4 mr-2"/>HackerRank</a>
                  <a href="https://www.instagram.com/she_poems" target="_blank" rel="noreferrer" className="btn-grad rounded-xl"><Instagram className="w-4 h-4 mr-2"/>Instagram</a>
                </div>
                <a href="/resume.pdf" download className="inline-flex mt-3 btn-grad rounded-xl"><Download className="w-4 h-4 mr-2"/>Download Resume</a>
              </div>
            </div>
            <form ref={form} onSubmit={sendEmail} className="card p-6 space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{fontFamily:"var(--font-body)"}}>Name</label>
                <input name="user_name" required className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm mb-1" style={{fontFamily:"var(--font-body)"}}>Email</label>
                <input type="email" name="user_email" required className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm mb-1" style={{fontFamily:"var(--font-body)"}}>Message</label>
                <textarea name="message" rows="5" required className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300" placeholder="Say hello..." />
              </div>
              <button type="submit" className="btn-grad rounded-xl">Send Message</button>
              {status && <p className="text-sm" style={{fontFamily:"var(--font-body)"}}>{status}</p>}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t bg-white/70">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-600" style={{fontFamily:"var(--font-body)"}}>
          © {new Date().getFullYear()} Karishma Shaik · Crafted with 💜🧡
        </div>
      </footer>

      <ScrollToTop />
    </div>
  );
}
