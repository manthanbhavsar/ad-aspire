import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Zap,
  Users,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  Globe,
  Menu,
  X,
  ChevronRight,
  Database,
  Search,
  ClipboardCheck,
  MousePointer2,
  Activity,
  Layers,
  Clock,
  Briefcase,
  Lightbulb,
  Target,
  LineChart
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);
  const [quizStep, setQuizStep] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'case-studies', label: 'Case Studies' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomeView setTab={setActiveTab} onBook={() => setShowAssessmentModal(true)} />;
      case 'services': return <ServicesView />;
      case 'about': return <AboutView />;
      case 'case-studies': return <CaseStudiesView />;
      default: return <HomeView setTab={setActiveTab} onBook={() => setShowAssessmentModal(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="bg-[#0A2540] p-1.5 rounded-lg shadow-lg shadow-blue-900/20">
                <ShieldCheck className="text-cyan-400 w-6 h-6" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black tracking-tighter text-[#0A2540]">INEVITABLE</span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-600 uppercase">Infotech</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id)}
                  className={`text-sm font-bold transition-colors uppercase tracking-wider ${activeTab === link.id ? 'text-cyan-600' : 'text-slate-500 hover:text-[#0A2540]'}`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => setShowAssessmentModal(true)}
                className="bg-[#0A2540] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/10"
              >
                Book Strategy Call
              </button>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden p-2 text-[#0A2540]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 py-6 flex flex-col gap-4 shadow-2xl">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => { setActiveTab(link.id); setIsMenuOpen(false); }}
                className="text-left text-lg font-bold text-slate-700 p-2 border-b border-slate-50"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => { setShowAssessmentModal(true); setIsMenuOpen(false); }}
              className="bg-[#0A2540] text-white px-5 py-4 rounded-xl text-center font-bold mt-4"
            >
              Book Release Strategy Call
            </button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-20 overflow-x-hidden">
        {renderContent()}
      </main>

      {/* Assessment Modal */}
      {showAssessmentModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl">
            <div className="bg-[#0A2540] p-8 text-white relative">
              <button
                onClick={() => { setShowAssessmentModal(false); setQuizStep(0); }}
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              <h3 className="text-2xl font-black mb-2 tracking-tight">Release Risk Assessment</h3>
              <p className="text-cyan-400 text-sm font-bold uppercase tracking-widest opacity-80">Stop deploying on "Hope"</p>
            </div>

            <div className="p-8 md:p-12">
              {quizStep === 0 ? (
                <div className="space-y-8">
                  <div className="text-center">
                    <h4 className="text-2xl font-bold text-slate-900 mb-4">How prepared is your next release?</h4>
                    <p className="text-slate-600">Take 30 seconds to find your risk score before the Go/No-Go call.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <button onClick={() => setQuizStep(1)} className="w-full text-left p-6 rounded-2xl border-2 border-slate-100 hover:border-cyan-500 hover:bg-cyan-50/30 transition-all flex justify-between items-center group">
                      <span className="font-bold text-[#0A2540]">Start Self-Assessment</span>
                      <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-cyan-500 group-hover:translate-x-1 transition-all" />
                    </button>
                  </div>
                </div>
              ) : quizStep < 4 ? (
                <div>
                  <div className="flex justify-between items-center mb-10">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Step {quizStep} of 3</span>
                    <div className="flex gap-1">
                      {[1, 2, 3].map(s => <div key={s} className={`h-1 w-8 rounded-full ${s <= quizStep ? 'bg-cyan-500' : 'bg-slate-100'}`}></div>)}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-8">
                    {quizStep === 1 && "Do you have a dedicated senior resource for exploratory testing?"}
                    {quizStep === 2 && "Are your critical revenue-generating flows tested manually every release?"}
                    {quizStep === 3 && "Is there a documented rollback plan if the migration fails?"}
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => setQuizStep(quizStep + 1)} className="p-6 rounded-2xl border border-slate-200 font-bold hover:bg-[#0A2540] hover:text-white transition-all">Yes</button>
                    <button onClick={() => setQuizStep(quizStep + 1)} className="p-6 rounded-2xl border border-slate-200 font-bold hover:bg-[#0A2540] hover:text-white transition-all">No / Not Sure</button>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-orange-100 text-orange-600 mb-6">
                    <AlertCircle size={40} />
                  </div>
                  <h4 className="text-3xl font-black text-slate-900 mb-2">High Risk Detected</h4>
                  <p className="text-slate-600 mb-10">Your current process has 3 major blind spots in exploratory validation. We recommend an urgent audit.</p>
                  <div className="flex flex-col gap-4">
                    <input type="text" placeholder="Work Email" className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                    <button className="bg-[#0A2540] text-white px-8 py-5 rounded-xl font-black uppercase tracking-widest hover:bg-cyan-600 transition-all">
                      Get Full Risk Report
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#0A2540] text-slate-400 py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6 text-white">
                <ShieldCheck className="text-cyan-400 w-7 h-7" />
                <div className="flex flex-col leading-none">
                  <span className="text-xl font-black tracking-tighter uppercase">INEVITABLE</span>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-400 uppercase">Infotech</span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                The Release Assurance Partner delivering peace of mind with speed. Senior-led QA specialists protecting high-stakes SaaS and Enterprise releases.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Core Services</h4>
              <ul className="space-y-4 text-sm">
                <li><button className="hover:text-cyan-400 transition-colors">Manual QA Services</button></li>
                <li><button className="hover:text-cyan-400 transition-colors">Release Readiness Testing</button></li>
                <li><button className="hover:text-cyan-400 transition-colors">Cloud Migration QA</button></li>
                <li><button className="hover:text-cyan-400 transition-colors">Dedicated QA Resources</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Company</h4>
              <ul className="space-y-4 text-sm">
                <li><button className="hover:text-cyan-400 transition-colors">Our Approach</button></li>
                <li><button className="hover:text-cyan-400 transition-colors">Success Stories</button></li>
                <li><button className="hover:text-cyan-400 transition-colors">Career Opportunities</button></li>
                <li><button className="hover:text-cyan-400 transition-colors">Contact Us</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Global Operations</h4>
              <p className="text-sm mb-6 text-slate-300">Synchronized for North American and European sprint cycles.</p>
              <div className="flex items-center gap-3 text-cyan-400">
                <Globe className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest text-white">Remote-First Culture</span>
              </div>
            </div>
          </div>
          <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em]">
            <p>© 2024 INEVITABLE INFOTECH. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Security Standards</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const HomeView = ({ setTab, onBook }) => (
  <div className="animate-in fade-in duration-1000">
    {/* Hero */}
    <section className="relative overflow-hidden pt-16 pb-24 md:pt-32 md:pb-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-blue-100 shadow-sm">
              <Activity className="w-3.5 h-3.5" />
              <span>The Release Assurance Partner</span>
            </div>
            <h1 className="text-5xl md:text-[5.5rem] font-black text-[#0A2540] leading-[0.95] md:leading-[0.9] tracking-tighter mb-8">
              Release Fast. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Release Assured.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-12 max-w-lg leading-relaxed font-medium">
              Senior-led manual QA and release readiness testing that protects your product from costly failure and deployment anxiety.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button
                onClick={onBook}
                className="bg-[#0A2540] text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-blue-900 transition-all shadow-2xl shadow-blue-900/30 group"
              >
                Start Risk Assessment
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => setTab('services')}
                className="bg-white text-[#0A2540] border-2 border-slate-200 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-[#0A2540] transition-all"
              >
                Explore Services
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(10,37,64,0.15)] border border-slate-100 relative overflow-hidden">
              <div className="flex justify-between items-center mb-10">
                <span className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">The Confidence Pipeline</span>
              </div>
              <div className="space-y-8">
                <PipelineStep step="01" title="Code Freeze" desc="Deployment environment lock" color="bg-slate-50" active />
                <div className="w-0.5 h-8 bg-slate-100 ml-5"></div>
                <PipelineStep step="02" title="Assurance Audit" desc="Senior exploratory validation" color="bg-cyan-500" text="text-white" pulse />
                <div className="w-0.5 h-8 bg-slate-100 ml-5"></div>
                <PipelineStep step="03" title="Go/No-Go" desc="Actionable risk intelligence" color="bg-slate-50" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Pain Trigger */}
    <section className="bg-slate-50 py-32 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-[#0A2540] mb-6 tracking-tight">
            Most Releases Fail for Predictable Reasons.
          </h2>
          <p className="text-slate-500 font-medium text-lg">Automation finds what you expect. We find what you missed.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <ProblemCard icon={<AlertCircle className="text-red-500" />} title="Missed Edge Cases" desc="Automated scripts only test what they're told. Real users don't follow scripts." />
          <ProblemCard icon={<Database className="text-orange-500" />} title="Migration Gaps" desc="Data integrity failures during cloud updates often stay hidden until customers report them." />
          <ProblemCard icon={<Users className="text-blue-500" />} title="User Flow Breaks" desc="Logic branches that look perfect in code but fail in human hands. We validate the journey." />
          <ProblemCard icon={<BarChart3 className="text-purple-500" />} title="Performance Risk" desc="Assumptions about load and latency crumble under pressure. We test the stress points." />
        </div>
      </div>
    </section>

    {/* Ideal For */}
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-black text-[#0A2540] mb-12">Who We Support.</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 text-blue-600 font-bold">01</div>
                <div>
                  <h4 className="font-bold text-lg text-[#0A2540]">Rapidly Scaling SaaS</h4>
                  <p className="text-slate-600 text-sm">When velocity creates technical debt and release anxiety.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center flex-shrink-0 text-cyan-600 font-bold">02</div>
                <div>
                  <h4 className="font-bold text-lg text-[#0A2540]">Enterprise Product Teams</h4>
                  <p className="text-slate-600 text-sm">Managing complex, multi-service releases with zero tolerance for failure.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0 text-purple-600 font-bold">03</div>
                <div>
                  <h4 className="font-bold text-lg text-[#0A2540]">System Integrators</h4>
                  <p className="text-slate-600 text-sm">Handling complex deliveries where integration is the biggest risk.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#0A2540] rounded-[3rem] p-12 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Globe className="w-48 h-48" />
            </div>
            <h3 className="text-2xl font-black mb-6">Distributed Team Synergy</h3>
            <p className="text-slate-300 leading-relaxed mb-8">
              We work with North American teams through overlapping hours, ensuring communication clarity without requiring full timezone dependency.
            </p>
            <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-widest text-xs">
              <Clock className="w-4 h-4" /> 72-Hour Deployment Cycle
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Final CTA */}
    <section className="py-32 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-6xl font-black text-[#0A2540] mb-12 tracking-tighter">Your Next Release <br />is Too Important to Guess.</h2>
        <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100 flex flex-col md:flex-row items-center gap-10 text-left">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">Book a Release Strategy Call</h3>
            <p className="text-slate-500">Not a sales pitch. A technical review of your current release risk and a custom mitigation plan.</p>
          </div>
          <button onClick={onBook} className="bg-[#0A2540] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-cyan-600 transition-all whitespace-nowrap">
            Schedule Now
          </button>
        </div>
      </div>
    </section>
  </div>
);

const PipelineStep = ({ step, title, desc, color, text = "text-[#0A2540]", active = false, pulse = false }) => (
  <div className={`flex items-center gap-6 transition-all ${active ? 'opacity-100' : 'opacity-60'}`}>
    <div className={`w-12 h-12 rounded-2xl ${color} ${text} flex items-center justify-center font-black text-lg shadow-sm relative`}>
      {step}
      {pulse && <div className="absolute inset-0 rounded-2xl bg-cyan-500 animate-ping opacity-25"></div>}
    </div>
    <div>
      <h4 className={`font-black text-lg ${text}`}>{title}</h4>
      <p className="text-sm text-slate-500 font-medium">{desc}</p>
    </div>
  </div>
);

const ProblemCard = ({ icon, title, desc }) => (
  <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl transition-all duration-300 group">
    <div className="mb-8 transform group-hover:scale-110 transition-transform duration-300">
      {React.cloneElement(icon, { size: 40, strokeWidth: 2.5 })}
    </div>
    <h3 className="text-xl font-black text-[#0A2540] mb-4 tracking-tight uppercase">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed font-medium">{desc}</p>
  </div>
);

const ModelBlock = ({ num, title, desc, features }) => (
  <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:border-blue-200 transition-all flex flex-col h-full group">
    <div className="text-6xl font-black text-slate-50 mb-8 group-hover:text-blue-50 transition-colors">{num}</div>
    <h3 className="text-2xl font-black text-[#0A2540] mb-4 tracking-tight">{title}</h3>
    <p className="text-slate-600 text-sm mb-10 leading-relaxed font-medium">{desc}</p>
    <div className="mt-auto space-y-4">
      {features.map((f, i) => (
        <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-700">
          <div className="w-5 h-5 rounded-full bg-cyan-50 flex items-center justify-center">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600" />
          </div>
          {f}
        </div>
      ))}
    </div>
  </div>
);

const ServicesView = () => (
  <div className="animate-in slide-in-from-bottom duration-500 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-24">
        <div className="text-cyan-600 font-black uppercase tracking-[0.3em] text-xs mb-4">Core Services</div>
        <h1 className="text-6xl font-black text-[#0A2540] mb-8 tracking-tighter uppercase">Manual QA Services.</h1>
        <p className="text-xl text-slate-600 font-medium leading-relaxed">Automation only tests for the "known." Our senior manual testers hunt for the "unknown"—identifying business logic failures that scripts simply cannot detect.</p>
      </div>

      <div className="space-y-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <h2 className="text-4xl font-black text-[#0A2540] mb-8 uppercase tracking-tight">Exploratory Testing & Functional Validation</h2>
            <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
              <p className="text-lg leading-relaxed font-medium">Why automated QA isn't enough: Scripts follow paths. Humans make mistakes. Our manual QA process simulates real-world stress and edge-case behavior to ensure your product doesn't just work, but thrives.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-[#0A2540] mb-2 uppercase text-xs tracking-widest">Business Logic Audit</h4>
                  <p className="text-xs">Validating complex calculations, permission sets, and revenue flows.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-[#0A2540] mb-2 uppercase text-xs tracking-widest">Negative Path Validation</h4>
                  <p className="text-xs">Testing what happens when users do what they "shouldn't" do.</p>
                </div>
              </div>
              <ul className="space-y-4 pt-4">
                <li className="flex items-center gap-3 font-bold text-slate-700"><CheckCircle2 className="text-cyan-500" /> UI/UX Consistency across 50+ Device/OS combinations</li>
                <li className="flex items-center gap-3 font-bold text-slate-700"><CheckCircle2 className="text-cyan-500" /> Complex multi-user role permission testing</li>
                <li className="flex items-center gap-3 font-bold text-slate-700"><CheckCircle2 className="text-cyan-500" /> API response validation under throttled connectivity</li>
              </ul>
            </div>
          </div>
          <div className="bg-[#0A2540] rounded-[3rem] p-12 text-white relative overflow-hidden group">
            <h3 className="text-2xl font-black mb-8 uppercase tracking-tight">Our Validation Framework</h3>
            <div className="space-y-8 relative z-10">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center font-black">1</div>
                <div>
                  <h4 className="font-bold uppercase text-xs tracking-[0.2em] mb-1">Requirement Mapping</h4>
                  <p className="text-slate-400 text-xs">Matching every feature to business outcome expectations.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center font-black">2</div>
                <div>
                  <h4 className="font-bold uppercase text-xs tracking-[0.2em] mb-1">Risk-Based Execution</h4>
                  <p className="text-slate-400 text-xs">Prioritizing high-revenue flows for deep manual scrutiny.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center font-black">3</div>
                <div>
                  <h4 className="font-bold uppercase text-xs tracking-[0.2em] mb-1">Incident IQ Reporting</h4>
                  <p className="text-slate-400 text-xs">Providing clear impact analysis, not just bug reports.</p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 right-0 opacity-5 group-hover:scale-110 transition-all duration-700 p-12">
              <ShieldCheck className="w-64 h-64" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-slate-100 pt-32">
          <ModelBlock num="02" title="Release Readiness" desc="The final objective Go/No-Go assessment based on real-world risk metrics." features={['Risk Priority Matrix', 'Confidence Scoring', 'Final Smoke Audit']} />
          <ModelBlock num="03" title="Dedicated QA Support" desc="Bypass recruitment delays. Get senior QA resources embedded in 72 hours." features={['Immediate Scale', 'Agile Synergy', 'Deep Product Knowledge']} />
          <ModelBlock num="04" title="Cloud Migration QA" desc="Validating data integrity and service continuity during major infra shifts." features={['DB Integrity Checks', 'Latency Baselines', 'Failover Validation']} />
        </div>
      </div>
    </div>
  </div>
);

const AboutView = () => (
  <div className="animate-in slide-in-from-bottom duration-500 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
        <div>
          <div className="text-cyan-600 font-black uppercase tracking-[0.3em] text-xs mb-6">Our DNA</div>
          <h1 className="text-6xl font-black text-[#0A2540] mb-10 leading-[1.1] tracking-tighter">Your Peace of Mind <br />is our <span className="text-cyan-500 underline decoration-blue-200 underline-offset-8">Product.</span></h1>
          <p className="text-xl text-slate-600 mb-8 font-medium leading-relaxed">
            Inevitable Infotech was founded on the belief that testing is not a "checkbox" activity. It is a risk-mitigation discipline that requires senior talent, architectural understanding, and an uncompromising focus on the user.
          </p>
          <div className="space-y-6 mb-12">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
              <ShieldCheck className="w-6 h-6 text-cyan-600 mt-1" />
              <div>
                <h4 className="font-black text-[#0A2540] uppercase text-sm tracking-tight mb-1">Risk Elimination</h4>
                <p className="text-sm text-slate-500 font-medium">We don't just find bugs; we identify deployment showstoppers.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
              <Zap className="w-6 h-6 text-blue-600 mt-1" />
              <div>
                <h4 className="font-black text-[#0A2540] uppercase text-sm tracking-tight mb-1">Velocity Protection</h4>
                <p className="text-sm text-slate-500 font-medium">Testing should accelerate releases, not delay them.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#0A2540] p-10 rounded-[2.5rem] text-white text-center shadow-2xl">
              <div className="text-5xl font-black mb-3 tracking-tighter">12+</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Years in QA</div>
            </div>
            <div className="bg-cyan-500 p-10 rounded-[2.5rem] text-white text-center shadow-2xl mt-12">
              <div className="text-5xl font-black mb-3 tracking-tighter">100%</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">On-Time Sprint</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <AboutFeature icon={<Target />} title="Precision" desc="We don't test everything; we test what matters most to your users." />
        <AboutFeature icon={<Lightbulb />} title="Intelligence" desc="Every bug report comes with impact analysis and mitigation paths." />
        <AboutFeature icon={<Globe />} title="Sync-Ready" desc="Perfect alignment with North American and European sprint cycles." />
        <AboutFeature icon={<Briefcase />} title="Senior First" desc="Zero juniors. Every tester has 5+ years of enterprise experience." />
      </div>
    </div>
  </div>
);

const AboutFeature = ({ icon, title, desc }) => (
  <div className="text-center p-8 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-cyan-200 transition-all">
    <div className="inline-flex p-4 rounded-2xl bg-white text-cyan-600 mb-6 shadow-sm">{icon}</div>
    <h4 className="font-black text-[#0A2540] uppercase text-xs tracking-widest mb-4">{title}</h4>
    <p className="text-xs text-slate-500 font-medium leading-relaxed">{desc}</p>
  </div>
);

const CaseStudiesView = () => (
  <div className="animate-in slide-in-from-bottom duration-500 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-24">
        <div className="text-cyan-600 font-black uppercase tracking-[0.3em] text-xs mb-4">Success Stories</div>
        <h1 className="text-6xl font-black text-[#0A2540] mb-8 tracking-tighter uppercase">Assurance in Action.</h1>
        <p className="text-xl text-slate-600 font-medium leading-relaxed">Proof of our impact across complex enterprise and SaaS environments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <CaseCard category="Fintech SaaS" title="Securing a High-Stakes Core Engine Pivot" desc="Validated a complete transaction logic overhaul for a global payments leader with 100% success rate." stat="98% Coverage" />
        <CaseCard category="Public Sector" title="Cloud Migration Without Data Loss" desc="Ensured seamless transition of 10M+ records to a new AWS architecture with zero service interruption." stat="0.0% Error Rate" />
        <CaseCard category="Healthcare" title="HIPAA-Compliant Release Flow" desc="Manual audit identifying 12 critical logic gaps in patient journey flows before market launch." stat="100% Secure" />
      </div>
    </div>
  </div>
);

const CaseCard = ({ category, title, desc, stat }) => (
  <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-500 group flex flex-col">
    <div className="h-3 bg-slate-100 group-hover:bg-cyan-500 transition-colors duration-500"></div>
    <div className="p-10 flex-1 flex flex-col">
      <div className="text-[10px] font-black text-cyan-600 uppercase tracking-[0.3em] mb-6">{category}</div>
      <h3 className="text-2xl font-black text-[#0A2540] mb-6 tracking-tight group-hover:text-cyan-600 transition-colors leading-tight">{title}</h3>
      <p className="text-slate-500 text-sm mb-10 leading-relaxed font-medium">{desc}</p>
      <div className="mt-auto pt-8 border-t border-slate-50 flex justify-between items-center">
        <div className="text-xs font-black text-[#0A2540] uppercase tracking-widest">{stat}</div>
        <button className="text-[#0A2540] hover:translate-x-2 transition-transform duration-300">
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  </div>
);

export default App;
