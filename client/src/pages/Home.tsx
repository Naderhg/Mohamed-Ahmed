import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUpLeft, Menu, MessageCircle, Phone, X } from "lucide-react";
import projectsData from "../projects.json";

type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  images: string[];
  coverImage: string;
};

const projects = projectsData as Project[];
const filters = ["الكل", "هوية بصرية", "محتوى بصري", "حملات إعلانية"];
const services = [
  { n: "01", title: "هوية بصرية", detail: "لوجو، ألوان، وخطوط يخلّوا البراند معروف من أول نظرة." },
  { n: "02", title: "تصميم سوشيال ميديا", detail: "بوستات وحملات متناسقة تخلي محتواك ملفت ومفهوم." },
  { n: "03", title: "إعلانات وحملات", detail: "فكرة بصرية متكاملة من أول الـkey visual لحد كل المقاسات." },
  { n: "04", title: "تغليف وتصميم مطبوعات", detail: "تصميمات عملية وشكلها حلو على الشاشة وفي إيد العميل." },
];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" dir="rtl">
        <div className="modal-topline">
          <span className="eyebrow"><span className="eyebrow-dot" /> دراسة حالة / {project.category}</span>
          <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="اقفل تفاصيل المشروع"><X size={21} /></button>
        </div>
        <div className="modal-heading">
          <div><p className="modal-subtitle">{project.subtitle}</p><h2 id="modal-title">{project.title}</h2></div>
          <p>{project.description}</p>
        </div>
        <div className="modal-gallery">
          {project.images.map((image, index) => <figure key={image} className={index === 0 ? "modal-image modal-image-featured" : "modal-image"}><img src={image} alt={`تصميم من مشروع ${project.title} رقم ${index + 1}`} loading="lazy" decoding="async" /></figure>)}
        </div>
        <div className="modal-bottom"><span>شغل بحب — محمد أحمد</span><button className="text-link" type="button" onClick={onClose}>رجوع للمشاريع <ArrowLeft size={16} /></button></div>
      </section>
    </div>
  );
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("الكل");
  const [selected, setSelected] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = useMemo(() => activeFilter === "الكل" ? projects : projects.filter((project) => project.category === activeFilter), [activeFilter]);

  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="portfolio" dir="rtl">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="محمد أحمد، الرئيسية"><span className="brand-mark">م<span>✳</span></span><span className="brand-name">محمد أحمد<small>مصمم جرافيك</small></span></a>
        <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "اقفل القائمة" : "افتح القائمة"}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="القائمة الرئيسية">
          <a href="#work" onClick={closeMenu}>شغلي</a><a href="#about" onClick={closeMenu}>عني</a><a href="#services" onClick={closeMenu}>بعمل إيه</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>نتكلم سوا <ArrowUpLeft size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse-dot" /> متاح لمشاريع جديدة</div>
            <h1>بخلّي البراند<br />يبان <span className="hero-accent">ويتحس.</span></h1>
            <p className="hero-intro">أنا محمد أحمد، مصمم جرافيك بحب أطلع من كل فكرة شكل بصري ليه شخصية — من الهوية لحد آخر بوست.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">شوف شغلي <ArrowDown size={17} /></a><a className="hero-secondary" href="#about">اعرف أنا مين <span>↙</span></a></div>
            <div className="hero-note"><span className="scribble-star">✳</span><span>فكرة واضحة.<br />تصميم يعيش.</span></div>
          </div>
          <div className="hero-art" aria-label="مختارات من أعمال محمد أحمد">
            <div className="hero-art-backdrop" />
            <div className="hero-art-label">مختارات من الشغل <span>2024 — 2026</span></div>
            <div className="hero-image hero-image-one"><img src={projects[4].coverImage} alt="تصميم حملة مطعم زيست" fetchPriority="high" decoding="async" /></div>
            <div className="hero-image hero-image-two"><img src={projects[1].coverImage} alt="تصميم حملة ميني مي" decoding="async" /></div>
            <div className="hero-image hero-image-three"><img src={projects[0].coverImage} alt="تصميم محتوى أحمد صفا" decoding="async" /></div>
            <div className="hero-sticker">أفكار<br />بتفرق<span>✳</span></div>
            <div className="hero-art-footer"><span>اختيار من المشاريع</span><span>01 / 05</span></div>
          </div>
          <a className="scroll-cue" href="#work"><span>انزل شوية</span><ArrowDown size={15} /></a>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading work-heading"><div><div className="kicker"><span className="kicker-line" /> معرض الأعمال</div><h2>شغل <span>على أرض الواقع.</span></h2></div><p>كل مشروع وراه حكاية وفكرة. دوس على أي مشروع عشان تشوف تفاصيل أكتر.</p></div>
          <div className="filters" role="group" aria-label="فلترة المشاريع">{filters.map((filter) => <button key={filter} type="button" className={activeFilter === filter ? "filter-chip active" : "filter-chip"} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>{filter}</button>)}</div>
          <div className="project-grid">
            {visibleProjects.map((project, index) => <article className={`project-card project-card-${index % 5}`} key={project.id}>
              <button className="project-image" type="button" onClick={() => setSelected(project)} aria-label={`افتح مشروع ${project.title}`}>
                <img src={project.coverImage} alt={`مشروع ${project.title}: ${project.subtitle}`} loading="lazy" decoding="async" />
                <span className="image-open"><ArrowUpLeft size={20} /></span><span className="image-index">0{projects.indexOf(project) + 1}</span>
              </button>
              <div className="project-meta"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.subtitle}</p></div><button className="project-arrow" type="button" onClick={() => setSelected(project)} aria-label={`تفاصيل ${project.title}`}><ArrowLeft size={19} /></button></div>
            </article>)}
          </div>
          <div className="gallery-end"><span>كل مشروع خطوة جديدة</span><span className="gallery-end-mark">✳</span><span>مفيش قالب واحد للكل</span></div>
        </section>

        <section className="about-section" id="about"><div className="about-inner section-wrap">
          <div className="about-badge"><span>المصمم<br />ورا الشغل</span><b>م</b><span className="badge-star">✳</span></div>
          <div className="about-copy"><div className="kicker kicker-light"><span className="kicker-line" /> نبذة عني</div><h2>مش مجرد شكل حلو.<br /><span>لازم يبقى ليه معنى.</span></h2><p>أنا محمد، مصمم جرافيك مهتم بالهوية البصرية ومحتوى السوشيال ميديا. بحب أفهم البراند الأول، وبعدها أبني له لغة بصرية تبقى واضحة، مختلفة، وسهلة تتعرف.</p><p>بالنسبالي التصميم الشاطر مش بيزحم الدنيا — هو بيعرف يخلّي الرسالة توصل في وقتها.</p><a className="about-link" href="#services">أقدر أساعدك في إيه؟ <ArrowLeft size={16} /></a></div>
          <div className="about-side-note"><span>القاهرة، مصر</span><span className="about-lines">✳ ✳ ✳</span><span>تصميم من القلب<br />ومن غير دوشة</span></div>
        </div></section>

        <section className="services-section section-wrap" id="services">
          <div className="section-heading"><div><div className="kicker"><span className="kicker-line" /> اللي بقدمه</div><h2>نظبطها <span>من أولها.</span></h2></div><p>من أول سؤال «إنت مين؟» لحد ما شغلك يبقى معروف وسط الزحمة.</p></div>
          <div className="service-list">{services.map((service) => <div className="service-row" key={service.n}><span className="service-number">{service.n}</span><h3>{service.title}</h3><p>{service.detail}</p><span className="service-plus">↙</span></div>)}</div>
        </section>

        <section className="contact-section section-wrap" id="contact"><div className="contact-card"><div className="contact-deco contact-deco-one">✳</div><div className="contact-deco contact-deco-two">✳</div><div className="contact-copy"><div className="kicker kicker-light"><span className="kicker-line" /> جاهز نبدأ؟</div><h2>عندك فكرة؟<br /><span>يلا نديها شكل.</span></h2><p>احكيلي عن مشروعك، ونشوف سوا إزاي نخليه يبان بالشكل الصح.</p><div className="contact-actions"><a className="button button-light" href="https://wa.me/201141419759?text=%D8%A3%D9%87%D9%84%D8%A7%D9%8B%20%D9%8A%D8%A7%20%D9%85%D8%AD%D9%85%D8%AF%D8%8C%20%D8%B4%D9%81%D8%AA%20%D8%A7%D9%84%D8%A8%D9%88%D8%B1%D8%AA%D9%81%D9%88%D9%84%D9%8A%D9%88%20%D9%88%D8%AD%D8%A7%D8%A8%D8%A8%20%D8%A3%D8%AA%D9%83%D9%84%D9%85%20%D8%B9%D8%A7%D9%83%20%D8%B9%D9%86%20%D9%85%D8%B4%D8%B1%D9%88%D8%B9." target="_blank" rel="noreferrer"><MessageCircle size={17} /> كلّمني واتساب</a><a className="button button-call" href="tel:+201141419759"><Phone size={17} /> اتصل بيا</a></div></div><div className="contact-stamp"><span>DESIGN<br />WITH<br />PURPOSE</span><b>م</b><i>✳</i></div></div></section>
      </main>

      <footer className="site-footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">م<span>✳</span></span><span className="brand-name">محمد أحمد<small>مصمم جرافيك</small></span></a><p>كل فكرة تستاهل تتشاف صح.</p><a className="back-top" href="#home">لأول الصفحة <ArrowUpLeft size={15} /></a><span className="copyright">© 2026 محمد أحمد</span></footer>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
