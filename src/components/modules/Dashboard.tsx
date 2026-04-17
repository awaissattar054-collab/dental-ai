import { Calendar, ShieldCheck, Calculator, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Practice Overview</h1>
          <p className="text-secondary mt-1">Welcome back, Dr. Sterling.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-card border border-border rounded-lg shadow-sm font-medium hover:bg-slate-800 transition-colors text-sm">
            Download Reports
          </button>
          <button className="px-4 py-2 bg-accent text-white rounded-lg shadow-lg shadow-accent/20 font-medium hover:bg-blue-600 transition-colors text-sm">
            Add New Patient
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Patients', value: '1,284', trend: '+12%', icon: Users },
          { label: 'Appointments Today', value: '18', trend: '4 urgent', icon: Calendar },
          { label: 'Pending Verification', value: '12', trend: '-2', icon: ShieldCheck },
          { label: 'Revenue (MTD)', value: '$54,200', trend: '+8%', icon: Calculator },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 group hover:border-accent/50"
          >
            <div className="flex justify-between items-start">
              <div className="p-2 bg-accent/10 rounded-lg">
                <stat.icon className="w-5 h-5 text-accent" />
              </div>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-md">
                {stat.trend}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-secondary">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1 tracking-tight">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-8">
          <h2 className="card-title mb-8">Recent Activity</h2>
          <div className="space-y-8">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-slate-800 border border-border flex items-center justify-center text-secondary group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                   <Users className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Sarah Jenkins scheduled a Root Canal</p>
                  <p className="text-xs text-secondary">Awaiting insurance verification</p>
                </div>
                <span className="text-xs text-secondary font-mono">2h ago</span>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card p-8">
          <h2 className="card-title mb-8">Urgent Triage</h2>
          <div className="space-y-4">
            {[1, 2].map((_, i) => (
              <div key={i} className="p-5 border border-rose-500/20 bg-rose-500/5 rounded-2xl">
                <div className="flex items-center gap-2 mb-2">
                   <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
                   <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">Emergency</p>
                </div>
                <p className="text-sm font-bold text-primary">Michael Scott</p>
                <p className="text-xs text-secondary mt-1">Severe toothache, localized swelling.</p>
                <button className="mt-4 w-full py-2 bg-rose-500/10 text-rose-500 border border-rose-500/20 text-xs font-bold rounded-lg hover:bg-rose-500 hover:text-white transition-all">
                  Contact Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
