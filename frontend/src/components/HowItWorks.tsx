import React from 'react';
import { UploadCloud, MessageSquare, GitBranch, Search, CheckCircle2 } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    { num: '01', title: 'UPLOAD', desc: 'Add your own knowledge.', icon: UploadCloud },
    { num: '02', title: 'ASK', desc: 'Ask naturally.', icon: MessageSquare },
    { num: '03', title: 'ROUTE', desc: 'The AI chooses the correct path.', icon: GitBranch },
    { num: '04', title: 'RETRIEVE', desc: 'Relevant knowledge is discovered.', icon: Search },
    { num: '05', title: 'ANSWER', desc: 'Receive a contextual response.', icon: CheckCircle2 },
  ];

  return (
    <section className="w-full py-20 px-4 lg:px-12 border-t border-white/10 bg-slate-950/90">
      <div className="max-w-6xl mx-auto space-y-12">

        <div className="text-center space-y-2">
          <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">WALKTHROUGH</span>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-slate-100">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((st) => {
            const IconComp = st.icon;
            return (
              <div
                key={st.num}
                className="glass-panel rounded-3xl p-6 border border-white/10 text-center space-y-4 hover:border-cyan-500/40 transition-all backdrop-blur-xl bg-slate-950/80 shadow-xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="text-2xl font-mono font-extrabold text-cyan-400 block">{st.num}</span>
                  <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-mono font-bold text-slate-100 uppercase">{st.title}</h3>
                </div>
                <p className="text-xs font-sans text-slate-400 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
