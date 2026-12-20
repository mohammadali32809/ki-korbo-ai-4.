import { useState } from 'react';
import {
  Sparkles, Menu, Sun, Moon, BrainCircuit, ShoppingBag, Pill,
  Tags, BriefcaseBusiness, Wallet, GraduationCap, PenLine,
  MessageCircle, History, UserRound, ArrowUp, Paperclip, Mic,
  Clock3, ChevronRight, X
} from 'lucide-react';

type Tool = { title: string; desc: string; icon: typeof BrainCircuit; color: string; prompt: string };

const tools: Tool[] = [
  { title: 'সিদ্ধান্ত সহকারী', desc: 'সমস্যার ৩টি পথ ও সেরা পরামর্শ', icon: BrainCircuit, color: 'blue', prompt: 'আমি একটি গুরুত্বপূর্ণ সিদ্ধান্ত নিতে চাই। আমাকে ৩টি বাস্তবসম্মত বিকল্প দিন।' },
  { title: 'স্মার্ট কেনাকাটা', desc: 'পণ্য, দাম ও তুলনা', icon: ShoppingBag, color: 'green', prompt: 'আমার বাজেট অনুযায়ী ভালো পণ্য কিনতে সাহায্য করুন।' },
  { title: 'ওষুধের তথ্য', desc: 'ব্যবহার, উপাদান ও সতর্কতা', icon: Pill, color: 'purple', prompt: 'এই ওষুধ সম্পর্কে নির্ভরযোগ্য তথ্য জানতে চাই: ' },
  { title: 'দাম জানুন', desc: 'পণ্যের বাজারদর ও মূল্য', icon: Tags, color: 'orange', prompt: 'এই পণ্যের বর্তমান বাজারদর জানতে চাই: ' },
  { title: 'ব্যবসা ও আয়', desc: 'আইডিয়া, পরিকল্পনা ও হিসাব', icon: BriefcaseBusiness, color: 'cyan', prompt: 'আমার বাজেট অনুযায়ী ব্যবসার পরিকল্পনা তৈরি করুন।' },
  { title: 'বাজেট সহকারী', desc: 'সঞ্চয়, খরচ ও আর্থিক পরিকল্পনা', icon: Wallet, color: 'teal', prompt: 'আমার মাসিক বাজেট পরিকল্পনা করতে সাহায্য করুন।' },
  { title: 'চাকরি ও ক্যারিয়ার', desc: 'চাকরি, দক্ষতা ও CV', icon: GraduationCap, color: 'pink', prompt: 'আমার ক্যারিয়ার পরিকল্পনা করতে সাহায্য করুন।' },
  { title: 'লেখালেখি', desc: 'পোস্ট, আবেদন ও অনুবাদ', icon: PenLine, color: 'indigo', prompt: 'আমার জন্য একটি লেখা তৈরি করুন: ' },
];

export default function App() {
  const [dark, setDark] = useState(true);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [active, setActive] = useState('হোম');

  function chooseTool(tool: Tool) {
    setQuestion(tool.prompt);
    document.getElementById('ask-box')?.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function askAI() {
    if (question.trim().length < 12) {
      setError('কমপক্ষে ১২ অক্ষরে আপনার প্রশ্নটি লিখুন।');
      return;
    }
    setLoading(true); setError(''); setAnswer('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problem: question.trim() })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'উত্তর পাওয়া যায়নি।');
      setAnswer(typeof data.answer === 'string' ? data.answer : (typeof data === 'string' ? data : JSON.stringify(data, null, 2)));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'সার্ভারে সংযোগ করা যায়নি। Backend সেটআপের পর AI চালু হবে।');
    } finally { setLoading(false); }
  }

  return (
    <div className={dark ? 'app dark' : 'app light'}>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Sparkles size={21}/></span><span><b>কি করবো AI</b><small>আপনার সিদ্ধান্তের স্মার্ট সঙ্গী।</small></span></a>
        <div className="top-actions">
          <button className="icon-btn" aria-label="থিম পরিবর্তন" onClick={() => setDark(!dark)}>{dark ? <Sun size={19}/> : <Moon size={19}/>}</button>
          <button className="icon-btn" aria-label="মেনু"><Menu size={21}/></button>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <div className="eyebrow"><span className="pulse"/> আপনার স্মার্ট AI সহকারী</div>
          <h1>এবার সিদ্ধান্ত নেওয়া<br/><em>হবে আরও সহজ।</em></h1>
          <p className="hero-copy">প্রশ্ন করুন, জানুন, তুলনা করুন এবং নিজের জন্য সঠিক সিদ্ধান্ত নিন।</p>
          <div className="ask-card">
            <label htmlFor="ask-box">আজ কী জানতে চান?</label>
            <textarea id="ask-box" value={question} onChange={e => setQuestion(e.target.value)} placeholder="আপনার প্রশ্নটি বাংলায় লিখুন..." rows={3}/>
            <div className="ask-bottom">
              <div className="ask-tools"><button type="button" title="শিগগির আসছে"><Paperclip size={17}/></button><button type="button" title="শিগগির আসছে"><Mic size={17}/></button><span>বাংলা অথবা Banglish</span></div>
              <button className="send-btn" onClick={askAI} disabled={loading}>{loading ? 'ভাবছি...' : 'জিজ্ঞাসা করুন'} <ArrowUp size={17}/></button>
            </div>
            {error && <p className="error">{error}</p>}
          </div>
          {answer && <div className="answer-card"><div className="answer-title"><Sparkles size={18}/> AI-এর উত্তর</div><pre>{answer}</pre></div>}
          <div className="quick-prompts"><span>যেমন:</span><button onClick={() => setQuestion('২০ হাজার টাকার মধ্যে কোন ফোনটি কেনা ভালো?')}>কোন ফোন কিনব?</button><button onClick={() => setQuestion('১৫ হাজার টাকা আয় দিয়ে কীভাবে সঞ্চয় করব?')}>কীভাবে সঞ্চয় করব?</button></div>
        </section>

        <section className="tools-section">
          <div className="section-heading"><div><span className="section-kicker">এক জায়গায় প্রয়োজনীয় সবকিছু</span><h2>আপনার AI টুলস</h2></div><span className="tool-count">০৮টি বিভাগ</span></div>
          <div className="tool-grid">
            {tools.map(tool => { const Icon = tool.icon; return <button className="tool-card" key={tool.title} onClick={() => chooseTool(tool)}><span className={`tool-icon ${tool.color}`}><Icon size={22}/></span><span className="tool-text"><b>{tool.title}</b><small>{tool.desc}</small></span><ChevronRight className="tool-arrow" size={17}/></button>; })}
          </div>
        </section>

        <section className="recent-card">
          <div className="recent-head"><div><span className="section-kicker">আপনার কাজ</span><h2>সাম্প্রতিক কার্যক্রম</h2></div><History size={20}/></div>
          <div className="empty-state"><span><MessageCircle size={22}/></span><b>এখনো কোনো প্রশ্ন নেই</b><small>আপনার AI কথোপকথন এখানে দেখা যাবে।</small></div>
        </section>
        <footer>© ২০২৬ কি করবো AI · তথ্য যাচাই করে সিদ্ধান্ত নিন।</footer>
      </main>

      <nav className="bottom-nav">
        {[['হোম', Sparkles], ['টুলস', BrainCircuit], ['AI চ্যাট', MessageCircle], ['ইতিহাস', Clock3], ['প্রোফাইল', UserRound]].map(([label, Icon]: any) => <button key={label} className={active === label ? 'nav-item selected' : 'nav-item'} onClick={() => { setActive(label); if (label === 'টুলস') document.querySelector('.tools-section')?.scrollIntoView({behavior:'smooth'}); }}><Icon size={19}/><span>{label}</span></button>)}
      </nav>
    </div>
  );
}