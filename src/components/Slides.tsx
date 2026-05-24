import React from 'react';
import { 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  Sprout, 
  Wallet, 
  Globe, 
  Briefcase, 
  LifeBuoy, 
  BarChart3, 
  MapPin, 
  CheckCircle2, 
  Target, 
  Zap, 
  Handshake, 
  Calendar,
  Layers,
  PieChart,
  ChevronRight,
  Mail,
  Phone,
  Link,
  FileText,
  Presentation,
  CheckCircle
} from 'lucide-react';

export const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-2 font-extrabold tracking-tighter ${className}`}>
    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
      <Sprout className="text-accent" size={24} />
    </div>
    <div className="flex flex-col leading-none">
      <span className="text-primary text-xl">GACE</span>
      <span className="text-secondary text-xs tracking-widest">ENTERPRISES</span>
    </div>
  </div>
);

export const MetricCard = ({ label, value, icon: Icon }: { label: string, value: string, icon: any }) => (
  <div className="card flex flex-col items-center text-center p-8">
    <div className="w-12 h-12 bg-brand-bg rounded-full flex items-center justify-center mb-4">
      <Icon className="text-primary" size={24} />
    </div>
    <div className="text-3xl font-bold text-primary mb-1">{value}</div>
    <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{label}</div>
  </div>
);

export const getSlidesContent = (handlers?: { onDownloadPdf?: () => void, onDownloadPpt?: () => void }) => [
  // 1. Cover Slide
  {
    id: 1,
    background: 'white',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center relative z-10">
        <Logo className="mb-12 scale-150" />
        <h1 className="text-6xl font-extrabold text-primary mb-4 leading-tight">
          Gace Enterprises Limited
        </h1>
        <div className="w-48 h-2 bg-accent mb-8" />
        <p className="text-2xl font-medium text-primary-light">
          Empowering Farmers. Financing Agriculture. Feeding Nigeria.
        </p>

        <div className="absolute -bottom-10 right-12 opacity-10 pointer-events-none">
          <Sprout size={400} className="text-primary" />
        </div>
      </div>
    )
  },
  // 2. The Food Security Challenge
  {
    id: 2,
    background: 'soft-green',
    title: "Nigeria’s Food Security Gap Is Growing",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {[
          { title: "Low Productivity", desc: "Traditional farming methods lead to yields far below global averages.", icon: TrendingUp },
          { title: "Limited Finance", desc: "Smallholders lack access to credit and investment to scale their operations.", icon: Wallet },
          { title: "Weak Infrastructure", desc: "Poor storage and distribution networks result in high post-harvest losses.", icon: Layers }
        ].map((item, i) => (
          <div key={i} className="card hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-6">
              <item.icon className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-primary">{item.title}</h3>
            <p className="text-gray-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    )
  },
  // 3. The Farmer Reality
  {
    id: 3,
    background: 'white',
    title: "The Farmers Feeding Nigeria Need Support",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8 items-center">
        <div>
          <div className="text-5xl font-extrabold text-primary mb-4">70%+</div>
          <p className="text-xl font-medium text-gray-700 mb-8">
            Of Nigeria’s food is produced by local farmers, yet many lack scientific, technical, and financial support.
          </p>
          <ul className="space-y-4">
            {[
              "Reliance on traditional, inefficient farming methods",
              "Limited access to high-quality inputs and seeds",
              "Weak integration with formal markets and buyers",
              "Lack of affordable credit from financial institutions",
              "Vulnerability to climate via rain-fed farming"
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 rounded-full bg-accent flex-shrink-0 flex items-center justify-center">
                  <ChevronRight size={14} className="text-primary font-bold" />
                </div>
                <span className="text-gray-600 font-medium">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative h-96 bg-brand-bg rounded-3xl overflow-hidden shadow-inner">
           <div className="absolute inset-0 flex items-center justify-center p-12">
             <div className="grid grid-cols-2 gap-4 w-full">
                <div className="h-48 bg-primary rounded-2xl flex flex-col p-6 text-white justify-end shadow-lg">
                  <BarChart3 size={32} className="mb-auto opacity-50" />
                  <span className="text-xs font-bold uppercase tracking-widest opacity-70">Yield Gap</span>
                  <span className="text-2xl font-bold">-40%</span>
                </div>
                <div className="h-48 bg-accent rounded-2xl flex flex-col p-6 text-primary justify-end shadow-lg transform translate-y-8">
                  <Wallet size={32} className="mb-auto opacity-50" />
                  <span className="text-xs font-bold uppercase tracking-widest opacity-70">Credit Gap</span>
                  <span className="text-2xl font-bold">85%</span>
                </div>
             </div>
           </div>
        </div>
      </div>
    )
  },
  // 4. Our Purpose
  {
    id: 4,
    background: 'soft-green',
    title: "Why Gace Enterprises Limited Exists",
    content: (
      <div className="space-y-8 mt-8">
        <p className="text-lg text-gray-700 max-w-3xl">
          Gace bridges the gap between local farmers and the knowledge, finance, technology, and market access needed to improve food production and secure Nigeria's future.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card bg-white p-10 border-l-8 border-primary">
            <h3 className="text-secondary text-sm font-bold uppercase tracking-widest mb-4">Mission</h3>
            <p className="text-xl font-medium leading-relaxed text-gray-800">
              To empower Nigerian farmers with modern agricultural knowledge, access to finance, and market opportunities that increase productivity, improve livelihoods, and strengthen food security.
            </p>
          </div>
          <div className="card bg-white p-10 border-l-8 border-accent" style={{ height: '285px' }}>
            <h3 className="text-primary text-sm font-bold uppercase tracking-widest mb-4">Vision</h3>
            <p className="text-xl font-medium leading-relaxed text-gray-800">
              To become a trusted agricultural development and investment platform driving food security across Nigeria.
            </p>
          </div>
        </div>
      </div>
    )
  },
  // 5. Our Solution
  {
    id: 5,
    background: 'white',
    title: "An Integrated Ecosystem for Agricultural Growth",
    content: (
      <div className="relative flex items-center justify-center mt-12 mb-12 flex-1">
        <div className="relative w-80 h-80 rounded-full border-4 border-dashed border-brand-bg flex items-center justify-center">
          <div className="w-48 h-48 rounded-full gradient-green flex flex-col items-center justify-center text-white text-center p-6 shadow-2xl z-10">
            <Logo className="mb-2 scale-75 invert grayscale brightness-200" />
            <div className="text-xs font-bold uppercase tracking-widest mt-2">Central Platform</div>
          </div>
          
          {/* Circular Pillars */}
          {[
            { label: "Farmer Training", icon: Sprout, pos: "-top-12 -translate-y-1/2" },
            { label: "Access to Finance", icon: Wallet, pos: "top-1/2 -right-12 translate-x-1/2 -translate-y-1/2" },
            { label: "Market Access", icon: Target, pos: "-bottom-12 translate-y-1/2" },
            { label: "Investor Linkage", icon: Globe, pos: "top-1/2 -left-12 -translate-x-1/2 -translate-y-1/2" }
          ].map((item, i) => (
            <div key={i} className={`absolute bg-white p-4 rounded-2xl shadow-lg border border-brand-bg flex flex-col items-center gap-2 w-40 text-center ${item.pos}`}>
              <div className="w-10 h-10 bg-brand-bg rounded-lg flex items-center justify-center">
                <item.icon className="text-primary" size={20} />
              </div>
              <span className="text-sm font-bold text-primary">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    )
  },
  // 6. Business Model
  {
    id: 6,
    background: 'soft-green',
    title: "How Gace Enterprises Limited Creates Value",
    content: (
      <div className="mt-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { title: "Training & Advisory", desc: "Expert technical knowledge services for farmer clusters.", icon: Sprout },
            { title: "Finance Facilitation", desc: "Processing and management fees for farmer credit access.", icon: Wallet },
            { title: "Investment Structuring", desc: "Revenue from structuring and managing farm project funds.", icon: PieChart },
            { title: "Input Distribution", desc: "Partnership margins on high-quality seed and fertilizer sales.", icon: Layers },
            { title: "Input Financing", desc: "Credit facilities for seeds, fertilizers, and modern hand-tools.", icon: Wallet },
            { title: "Market Linkage", desc: "Commissions on bulk produce sales to off-takers.", icon: Target }
          ].map((item, i) => (
            <div key={i} className="card flex gap-4 items-start group hover:bg-primary hover:text-white transition-all duration-300">
              <div className="p-3 bg-brand-bg rounded-lg group-hover:bg-white/20">
                <item.icon size={24} className="text-primary group-hover:text-accent" />
              </div>
              <div>
                <h4 className="font-bold mb-1">{item.title}</h4>
                <p className="text-xs opacity-70 leading-relaxed font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  },
  // 7. Revenue Model
  {
    id: 7,
    background: 'white',
    title: "Projected Revenue Model",
    content: (
      <div className="mt-8 overflow-hidden rounded-2xl shadow-lg border border-brand-bg">
        <table className="w-full text-left bg-white border-collapse text-xs md:text-sm">
          <thead className="bg-primary text-white">
            <tr>
              <th className="px-4 py-3 font-bold border-b border-primary-light">Revenue Source</th>
              <th className="px-4 py-3 font-bold border-b border-primary-light">Example Assumption</th>
              <th className="px-4 py-3 font-bold border-b border-primary-light text-right">Potential Annual Revenue</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {[
              { source: "Training programs", assumption: "2,000 farmers × ₦5,000", revenue: "₦10,000,000" },
              { source: "Input supply margin", assumption: "₦100M input volume × 8% margin", revenue: "₦8,000,000" },
              { source: "Finance facilitation", assumption: "₦200M facilitated loans × 3% fee", revenue: "₦6,000,000" },
              { source: "Investor project management", assumption: "₦300M managed capital × 5% fee", revenue: "₦15,000,000" },
              { source: "Market linkage commission", assumption: "₦250M produce sales × 2.5%", revenue: "₦6,250,000" },
              { source: "Advisory and grants", assumption: "Institutional contracts", revenue: "₦20,000,000+" }
            ].map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-brand-bg/30"}>
                <td className="px-4 py-3 font-bold text-primary">{row.source}</td>
                <td className="px-4 py-3 font-medium">{row.assumption}</td>
                <td className="px-4 py-3 font-black text-right text-primary">{row.revenue}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-brand-bg/80">
            <tr>
              <td colSpan={2} className="px-4 py-4 font-black text-primary uppercase tracking-widest text-[10px] md:text-xs text-left">Estimated Total Annual Revenue Potential</td>
              <td className="px-4 py-4 font-black text-xl md:text-2xl text-primary text-right">₦65,250,000+</td>
            </tr>
          </tfoot>
        </table>
      </div>
    )
  },
  // 8. Target Customers
  {
    id: 8,
    background: 'white',
    title: "Who We Serve",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <div className="card space-y-6">
          <div className="flex items-center gap-4 text-primary">
            <Users size={32} strokeWidth={2.5} />
            <h3 className="text-2xl font-bold">Farmers</h3>
          </div>
          <ul className="space-y-3 text-sm text-gray-600 font-medium">
            <li>• Smallholder farmers</li>
            <li>• Agricultural cooperatives</li>
            <li>• Women and youth farmers</li>
            <li>• Emerging medium-scale farmers</li>
          </ul>
        </div>
        <div className="card space-y-6 border-accent">
          <div className="flex items-center gap-4 text-primary font-bold">
            <TrendingUp size={32} strokeWidth={2.5} />
            <h3 className="text-2xl font-bold">Investors</h3>
          </div>
          <ul className="space-y-3 text-sm text-gray-600 font-medium">
            <li>• Individual retail investors</li>
            <li>• Diaspora investors</li>
            <li>• Impact investors</li>
            <li>• Agricultural venture funds</li>
            <li>• Corporate project partners</li>
          </ul>
        </div>
        <div className="card space-y-6">
          <div className="flex items-center gap-4 text-primary">
            <Handshake size={32} strokeWidth={2.5} />
            <h3 className="text-2xl font-bold">Partners</h3>
          </div>
          <ul className="space-y-3 text-sm text-gray-600 font-medium">
            <li>• Microfinance and commercial banks</li>
            <li>• Input suppliers & manufacturers</li>
            <li>• International NGOs</li>
            <li>• Govt agricultural agencies</li>
            <li>• Food processors and off-takers</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 9,
    background: 'soft-green',
    title: "Clear Value for Every Stakeholder",
    content: (
      <div className="mt-8 overflow-hidden rounded-2xl shadow-sm border border-brand-bg">
        <table className="w-full text-left bg-white border-collapse">
          <thead className="bg-primary text-white">
            <tr>
              <th className="px-6 py-4 font-bold border-b border-primary-light">Stakeholder</th>
              <th className="px-6 py-4 font-bold border-b border-primary-light">The Gace Value</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {[
              { s: "Farmers", v: "Higher yields, scientific knowledge, finance access, reliable market linkage." },
              { s: "Investors", v: "Vetted agricultural projects, transparent reporting, impact-driven returns." },
              { s: "Financial Inst.", v: "Verified farmer data, reduced lending risk, structured repayment systems." },
              { s: "Buyers", v: "Reliable year-round supply, quality-controlled produce, organized farmer clusters." },
              { s: "Communities", v: "Job creation, rural income growth, improved local food availability." }
            ].map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-brand-bg/30"}>
                <td className="px-6 py-4 font-bold text-primary">{row.s}</td>
                <td className="px-6 py-4 font-medium">{row.v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  },
  {
    id: 10,
    background: 'white',
    title: "Agriculture Remains One of Nigeria’s Biggest Opportunities",
    content: (
      <div className="space-y-8 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <MetricCard label="Population Market" value="200M+" icon={Users} />
          <MetricCard label="Produced Locally" value="70%+" icon={Sprout} />
          <MetricCard label="Smallholder Farmers" value="Millions" icon={Briefcase} />
          <MetricCard label="Local Demand" value="High" icon={Target} />
        </div>
        <div className="card bg-brand-bg/50 border-none p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="flex items-center gap-3 text-primary font-bold">
                <CheckCircle2 size={20} className="text-accent" />
                Nigeria has a large and growing food market
              </p>
              <p className="flex items-center gap-3 text-primary font-bold">
                <CheckCircle2 size={20} className="text-accent" />
                Demand for local production is increasing rapidly
              </p>
            </div>
            <div className="space-y-4">
              <p className="flex items-center gap-3 text-primary font-bold">
                <CheckCircle2 size={20} className="text-accent" />
                Agricultural financing remains underdeveloped
              </p>
              <p className="flex items-center gap-3 text-primary font-bold">
                <CheckCircle2 size={20} className="text-accent" />
                Investors need credible, vetted opportunities
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 11,
    background: 'soft-green',
    title: "Our Market Entry Plan",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {[
          { 
            phase: "Phase 1: Pilot", 
            items: ["Select priority farmer clusters", "Register & verify first 500 farmers", "Deliver foundational training", "Build partner base"],
            color: "primary"
          },
          { 
            phase: "Phase 2: Validate", 
            items: ["Measure yield improvements", "Facilitate first farmer financing", "Connect clusters to buyers", "Publish impact reports"],
            color: "accent"
          },
          { 
            phase: "Phase 3: Scale", 
            items: ["Expand across more LGAs", "Launch digital farmer platform", "Attract large scale investors", "Build aggregation hubs"],
            color: "primary"
          }
        ].map((step, i) => (
          <div key={i} className="flex flex-col">
            <div className={`h-2 w-full rounded-full mb-6 ${step.color === 'primary' ? 'bg-primary' : 'bg-accent'}`} />
            <h3 className="text-2xl font-bold mb-6 text-primary">{step.phase}</h3>
            <ul className="space-y-4">
              {step.items.map((item, j) => (
                <li key={j} className="flex items-center gap-3 group">
                  <ChevronRight size={16} className={`${step.color === 'primary' ? 'text-primary' : 'text-accent'}`} />
                  <span className="text-sm font-medium text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 12,
    background: 'white',
    title: "Measuring What Matters",
    content: (
      <div className="grid grid-cols-3 md:grid-cols-4 gap-4 mt-8">
        {[
          { label: "Farmers Registered", value: "5,000+", icon: Users },
          { label: "Farmers Trained", value: "3,500+", icon: Sprout },
          { label: "Finance Facilitated", value: "₦50M+", icon: Wallet },
          { label: "Hectares Improved", value: "2,000+", icon: Globe },
          { label: "Yield Increase %", value: "35%+", icon: TrendingUp },
          { label: "Produce Sold", value: "1,500T+", icon: Target },
          { label: "Investors Joined", value: "200+", icon: PieChart },
          { label: "Jobs Created", value: "150+", icon: Briefcase }
        ].map((metric, i) => (
          <div key={i} className="card p-4 text-center group hover:border-primary transition-colors">
            <div className="w-10 h-10 bg-brand-bg rounded-lg flex items-center justify-center mx-auto mb-3">
              <metric.icon size={20} className="text-primary group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-lg font-bold text-gray-400 mb-1">{metric.value}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-primary">{metric.label}</div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 13,
    background: 'soft-green',
    title: "Why Gace Enterprises Limited Can Win",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <div className="space-y-6">
          {[
            "Local farmer-centered approach with deep empathy",
            "Integrated support model covering all farmer needs",
            "Trust-based community engagement & verification",
            "Unique investor linkage for agricultural projects",
            "Practical, field-based technical training curriculum",
            "Transparent reporting for impact and financial metrics",
            "Scalable model adaptable to various Nigerian states"
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={18} className="text-accent" />
              </div>
              <span className="font-bold text-gray-700">{text}</span>
            </div>
          ))}
        </div>
        <div className="bg-primary rounded-3xl p-10 flex flex-col items-center justify-center text-center text-white relative overflow-hidden">
           <Sprout className="absolute -bottom-10 -right-10 text-white/5" size={300} />
           <Target size={48} className="text-accent mb-6" />
           <h3 className="text-3xl font-bold mb-4">Strategic Execution</h3>
           <p className="text-lg opacity-80 leading-relaxed font-medium">
             Unlike broad policy initiatives, Gace operates at the cluster level, ensuring every naira of capital and every hour of knowledge reaches the actual soil.
           </p>
        </div>
      </div>
    )
  },
  {
    id: 14,
    background: 'white',
    title: "12-Month Execution Roadmap",
    content: (
      <div className="mt-16 relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-brand-bg -translate-y-1/2" />
        <div className="grid grid-cols-6 gap-2">
          {[
            { m: "M1-2", t: "Setup", d: "Brand, Web, Partner Mapping" },
            { m: "M3-4", t: "Farmers", d: "Registration & Cluster Selection" },
            { m: "M5-6", t: "Training", d: "Content Rollout & Finance Support" },
            { m: "M7-8", t: "Projects", d: "First Investment-backed Farms" },
            { m: "M9-10", t: "Markets", d: "Buyer Agreements & Linkage" },
            { m: "M11-12", t: "Growth", d: "Impact Reports & Expansion" }
          ].map((item, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className="text-xs font-bold text-gray-400 mb-4">{item.m}</div>
              <div className="w-4 h-4 rounded-full bg-accent border-4 border-white shadow-sm mb-4" />
              <h4 className="text-sm font-bold text-primary mb-2">{item.t}</h4>
              <p className="text-[10px] text-gray-500 font-medium px-2">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 15,
    background: 'soft-green',
    title: "We Are Building With Strategic Partners",
    content: (
      <div className="space-y-12 mt-8">
        <div className="flex flex-wrap justify-center gap-4">
          {["Microfinance Banks", "Commercial Banks", "DFIs", "NGOs", "Donor Agencies", "Input Suppliers", "Insurers", "Food Processors", "Commodity Buyers", "Government Agencies"].map((name, i) => (
            <div key={i} className="bg-white px-4 py-2 rounded-full border border-brand-bg text-sm font-bold text-primary shadow-sm">
              {name}
            </div>
          ))}
        </div>
        <div className="card gradient-green border-none text-white p-10 text-center">
          <Handshake size={48} className="mx-auto mb-6 text-accent" />
          <h3 className="text-2xl font-bold mb-4">Our Partnership Ask</h3>
          <p className="text-lg opacity-90 max-w-2xl mx-auto font-medium">
            We seek partners to support farmer financing, technical training, high-quality input supply, irrigation technology, and fair market access.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 16,
    background: 'white',
    title: "Your Capital Can Strengthen Nigeria’s Food System",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mt-12">
        <div className="md:col-span-2 space-y-8 pt-8">
          <h3 className="text-2xl font-black text-primary">Investor Value</h3>
          <ul className="space-y-5">
            {[
              "Structured agricultural projects",
              "Verified farmer cluster data",
              "Transparent performance updates",
              "Measurable social impact",
              "National food security contribution"
            ].map((text, i) => (
              <li key={i} className="flex items-center gap-4 group">
                <div className="w-8 h-8 rounded-full bg-brand-bg flex items-center justify-center border-2 border-primary/10 group-hover:bg-primary transition-colors">
                   <CheckCircle2 size={18} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <span className="text-lg font-bold text-gray-700">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3 card bg-white p-8 overflow-hidden relative border-4 border-brand-bg/50 shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-5 rounded-bl-[100px]" />
          <h3 className="text-2xl font-black mb-8 text-accent flex items-center gap-3">
            <Briefcase size={28} /> Use of Funds
          </h3>
          <div className="grid grid-cols-2 gap-x-12 gap-y-12 relative z-10 transition-all duration-500">
            {[
              { t: "Farmer Training", i: Sprout },
              { t: "Input Financing", i: Wallet },
              { t: "Irrigation Support", i: Globe },
              { t: "Storage & Aggregation", i: Layers },
              { t: "Market Linkage", i: Target },
              { t: "Digital Platform", i: Zap }
            ].map((fund, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-brand-bg rounded-2xl flex items-center justify-center border border-primary/5 group-hover:bg-accent transition-all duration-300">
                   <fund.i size={28} className="text-accent group-hover:text-primary transition-colors" />
                </div>
                <span className="text-lg font-black text-primary group-hover:translate-x-1 transition-transform">{fund.t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Caption as seen in screenshot */}
        <div className="md:col-span-5 mt-4 p-4 border-t border-brand-bg flex items-center gap-4 text-xs font-bold text-accent/80 uppercase tracking-widest whitespace-nowrap overflow-hidden">
          <div className="animate-marquee hover:pause flex gap-12">
            <span>Farmer Training: Building technical capacity and modern agricultural skills within rural farming clusters.</span>
            <span>Input Financing: Providing credit for high-quality seeds, fertilizers, and tools.</span>
            <span>Irrigation Support: Solar kits for year-round production.</span>
            <span>Storage: Reducing post-harvest waste.</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 17,
    background: 'green',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center text-white relative">
        <Logo className="mb-8 scale-150 invert grayscale brightness-200" />
        <h2 className="text-5xl font-extrabold mb-4">Let’s Grow Nigeria Together</h2>
        <p className="text-xl opacity-90 max-w-2xl mb-8 font-medium">
          Gace Enterprises Limited is building a trusted bridge between farmers, finance, technology, markets, and investors.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mb-12">
          <div className="flex flex-col items-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm">
            <Mail className="text-accent mb-4" />
            <span className="text-xs uppercase font-bold tracking-widest opacity-50 mb-1">Email</span>
            <a href="mailto:hello@gaceenterprise.com.ng" className="font-bold">hello@gaceenterprise.com.ng</a>
          </div>
          <div className="flex flex-col items-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm">
            <Phone className="text-accent mb-4" />
            <span className="text-xs uppercase font-bold tracking-widest opacity-50 mb-1">Phone</span>
            <span className="font-bold">+234 800 GACE 001</span>
          </div>
          <div className="flex flex-col items-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm">
            <Link className="text-accent mb-4" />
            <span className="text-xs uppercase font-bold tracking-widest opacity-50 mb-1">Website</span>
            <a href="https://www.gaceenterprise.com.ng" target="_blank" className="font-bold">www.gaceenterprise.com.ng</a>
          </div>
        </div>
        <div className="mt-8 text-xs font-bold uppercase tracking-[0.2em] opacity-30">
          Abuja, Nigeria
        </div>
        
        <Sprout size={400} className="absolute -top-40 -left-40 text-white/5 rotate-12" />
        <Users size={300} className="absolute -bottom-20 -right-20 text-white/5 -rotate-12" />
      </div>
    )
  }
];
