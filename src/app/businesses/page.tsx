import Link from 'next/link';
const divisions = [
{slug:'adx-ai',name:'ADX AI',summary:'Intelligent automation, AI assistants and connected business systems.',focus:'INTELLIGENCE'},
{slug:'adx-growth',name:'ADX Growth',summary:'Brand strategy, marketing, search visibility and business growth.',focus:'GROWTH'},
{slug:'adx-digital',name:'ADX Digital',summary:'Websites, applications, software and digital infrastructure.',focus:'DIGITAL'},
{slug:'adx-nexus',name:'ADX Nexus',summary:'Signage, fabrication, physical brand environments and execution.',focus:'ENGINEERING'},
{slug:'adx-studios',name:'ADX Studios',summary:'Creative design, interiors, architecture and visual production.',focus:'CREATIVE'}
];
export default function BusinessesPage(){return <main className="simple-page adx-container"><Link className="text-link" href="/">← ADXverse</Link><p className="adx-eyebrow">OUR BUSINESSES</p><h1 className="adx-heading-xl">Five divisions.<br/>One connected vision.</h1><p className="adx-body-lg">Explore the specialist capabilities that come together across the ADXverse ecosystem.</p><div className="simple-grid">{divisions.map(d=><Link className="simple-card" href={`/businesses/${d.slug}`} key={d.slug}><span>{d.focus}</span><h2>{d.name}</h2><p>{d.summary}</p><b>Explore division ↗</b></Link>)}</div></main>}
