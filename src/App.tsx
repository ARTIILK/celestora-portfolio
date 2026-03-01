import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowDown, 
  ArrowRight, 
  ExternalLink, 
  X, 
  CheckCircle2, 
  Copy, 
  Shield, 
  Users, 
  Zap, 
  Layers, 
  Server, 
  Code, 
  MessageSquare,
  Sparkles,
  Heart
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useState, useEffect, Suspense, lazy } from "react";
import useSWR from "swr";

const Scene = lazy(() => import("./components/Scene"));

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function DiscordCard() {
  const { data, error } = useSWR("https://api.lanyard.rest/v1/users/1459859699624186053", fetcher, {
    refreshInterval: 10000,
  });

  if (error) return null;
  if (!data) return <div className="animate-pulse h-24 bg-white/5 rounded-2xl border border-white/10" />;

  const user = data.data.discord_user;
  const status = data.data.discord_status;
  const activity = data.data.activities?.find((a: any) => a.type === 0);

  const statusColors = {
    online: "bg-emerald-500",
    idle: "bg-amber-500",
    dnd: "bg-rose-500",
    offline: "bg-zinc-500",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 rounded-2xl flex items-center space-x-4 max-w-sm w-full"
    >
      <div className="relative">
        <img 
          src={`https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png`} 
          alt={user.username} 
          className="w-16 h-16 rounded-full border-2 border-white/10"
          referrerPolicy="no-referrer"
        />
        <div className={cn("absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-[#0A0909]", statusColors[status as keyof typeof statusColors])} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-brand-ink truncate">{user.global_name || user.username}</h4>
        <p className="text-xs text-brand-muted truncate">@{user.username}</p>
        {activity && (
          <div className="mt-2 flex items-center space-x-1 text-[10px] text-brand-accent font-medium">
            <Sparkles className="w-3 h-3" />
            <span className="truncate">Playing {activity.name}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

const SERVERS = [
  "Golden MC", "Universal MC", "Apple MC", "Zyper MC", "Cursed MC", 
  "Choco MC", "VIPMC", "BlueMC", "SoulMC", "Mango MC", "Flame MC"
];

const RESPONSIBILITIES = [
  "Full server setup & internal structuring",
  "Staff recruitment, supervision & coordination",
  "Moderation systems & rule enforcement",
  "Conflict resolution & discipline handling",
  "Activity growth & server stability management"
];

const PLUGINS = {
  "Core Management": ["EssentialsX", "LuckPerms", "Vault", "CoreProtect", "LiteBans", "AdvancedBan"],
  "World & Protection": ["WorldEdit", "WorldGuard"],
  "Optimization": ["ClearLag", "ViaVersion", "ViaBackwards"],
  "Community": ["TAB", "PlaceholderAPI", "DiscordSRV", "AuctionHouse", "ShopGUI+", "Citizens"]
};

const STRENGTHS = [
  { title: "Leadership & Team Coordination", icon: Users },
  { title: "Professional Communication", icon: MessageSquare },
  { title: "Calm Decision-Making Under Pressure", icon: Shield },
  { title: "Structured Planning & Execution", icon: Layers },
  { title: "Long-Term Growth Strategy", icon: Zap }
];

const ACHIEVEMENTS = [
  "Structured & developed 20+ servers",
  "Managed multiple active staff teams",
  "Improved internal systems & moderation quality",
  "Helped servers achieve stability & growth"
];

export default function App() {
  const [copied, setCopied] = useState(false);

  const copyDiscord = () => {
    navigator.clipboard.writeText("celestora__");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen text-brand-ink selection:bg-brand-accent selection:text-brand-bg">
      <Suspense fallback={null}>
        <Scene />
      </Suspense>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-8 md:px-12 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-serif font-bold tracking-tighter text-gradient"
        >
          CELESTORA.
        </motion.div>
        
        <div className="flex items-center space-x-6">
          <motion.a 
            href="#contact"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-6 py-2 glass-card rounded-full text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all"
          >
            Hire Me
          </motion.a>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="text-center space-y-6"
          >
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xs uppercase tracking-[0.5em] text-brand-muted block"
            >
              Elite Minecraft Server Management Specialist
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-7xl md:text-9xl font-serif leading-none tracking-tighter"
            >
              Building <span className="italic text-gradient">Structure.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="max-w-xl mx-auto text-brand-muted text-sm md:text-base leading-relaxed font-medium"
            >
              Building Structure • Leading Teams • Creating Stability
            </motion.p>
            
            <div className="pt-12 flex flex-col items-center space-y-8">
              <DiscordCard />
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ArrowDown className="w-5 h-5 text-brand-muted" />
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Profile Overview */}
        <section className="py-32 px-6 md:px-12 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-2 text-brand-accent">
                <Sparkles className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-widest font-bold">Profile Overview</span>
              </div>
              <h2 className="text-4xl md:text-5xl leading-tight">
                3+ Years of <span className="italic text-gradient">Professional</span> Management.
              </h2>
              <p className="text-brand-muted leading-relaxed">
                With over 3+ years of professional Minecraft server management experience, I specialize in creating structured, stable, and growth-focused communities.
              </p>
              <p className="text-brand-muted leading-relaxed">
                At 17, I bring maturity, leadership, and technical expertise to every project I contribute to. My focus is long-term development, disciplined staff coordination, and professional server standards.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl space-y-6 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-brand-accent/10 transition-colors" />
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-brand-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">The Vision</h3>
                  <p className="text-xs text-brand-muted">Structured, stable, and growth-focused.</p>
                </div>
              </div>
              <p className="text-sm text-brand-muted leading-relaxed relative z-10">
                I specialize in creating structured communities where staff are coordinated and server standards are held to the highest professional level.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Professional Experience */}
        <section className="py-32 px-6 md:px-12 bg-white/[0.01] border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-brand-accent">Professional Experience</span>
                <h2 className="text-4xl md:text-6xl">Servers <span className="italic">Worked On.</span></h2>
              </div>
              <p className="max-w-xs text-brand-muted text-sm">Over 20+ additional servers managed beyond the elite list.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {SERVERS.map((server, i) => (
                <motion.div
                  key={server}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -5, borderColor: "rgba(124, 255, 183, 0.3)" }}
                  className="glass-card p-4 rounded-xl text-center text-[10px] uppercase tracking-widest font-bold cursor-default"
                >
                  {server}
                </motion.div>
              ))}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="glass-card p-4 rounded-xl text-center text-[10px] uppercase tracking-widest font-bold bg-brand-accent/10 text-brand-accent border-brand-accent/20"
              >
                20+ Additional Servers
              </motion.div>
            </div>

            <div className="mt-24 grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <h3 className="text-3xl italic">Key Responsibilities</h3>
                <div className="space-y-4">
                  {RESPONSIBILITIES.map((resp, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center space-x-4 group"
                    >
                      <span className="text-xl group-hover:scale-125 transition-transform duration-300">🌸</span>
                      <span className="text-sm text-brand-muted group-hover:text-brand-ink transition-colors">{resp}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="glass-card p-10 rounded-3xl flex flex-col justify-center space-y-6 relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 text-9xl font-serif italic text-brand-accent opacity-[0.03] rotate-12">2026</div>
                <p className="text-xl leading-relaxed italic font-serif">
                  "I am open to serious and long-term management roles."
                </p>
                <div className="h-px w-12 bg-brand-accent" />
                <p className="text-[10px] uppercase tracking-[0.2em] text-brand-muted">Celestora • 2026</p>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Expertise */}
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-20">
            <span className="text-xs uppercase tracking-widest text-brand-secondary">Technical Expertise</span>
            <h2 className="text-4xl md:text-6xl">Plugins & <span className="italic">Systems.</span></h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(PLUGINS).map(([category, list], i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 rounded-2xl space-y-6 group"
              >
                <h4 className="text-xs uppercase tracking-widest text-brand-accent font-bold group-hover:text-brand-secondary transition-colors">{category}</h4>
                <ul className="space-y-3">
                  {list.map(plugin => (
                    <li key={plugin} className="text-sm text-brand-muted flex items-center space-x-2">
                      <div className="w-1 h-1 rounded-full bg-brand-accent/40" />
                      <span>{plugin}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              "Advanced Permissions & Rank Systems",
              "Economy & Shop Configuration",
              "Anti-Grief & Logging Systems",
              "Professional Chat & Scoreboard Setup",
              "Performance Optimization"
            ].map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center space-x-3 text-[10px] uppercase tracking-widest font-bold text-brand-muted hover:text-brand-accent transition-colors cursor-default"
              >
                <CheckCircle2 className="w-4 h-4 text-brand-accent" />
                <span>{feature}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Core Strengths & Achievements */}
        <section className="py-32 px-6 md:px-12 bg-brand-accent/[0.01]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24">
            <div className="space-y-12">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-brand-muted">Core Strengths</span>
                <h2 className="text-4xl md:text-5xl">Professional <span className="italic">Pillars.</span></h2>
              </div>
              <div className="grid gap-6">
                {STRENGTHS.map((strength, i) => (
                  <motion.div
                    key={strength.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-6 rounded-2xl flex items-center space-x-6 group cursor-default"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-brand-accent/20 transition-all duration-500">
                      <strength.icon className="w-5 h-5 text-brand-accent" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em]">◈ {strength.title}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-12">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-brand-muted">Achievements</span>
                <h2 className="text-4xl md:text-5xl">Proven <span className="italic">Success.</span></h2>
              </div>
              <div className="space-y-6">
                {ACHIEVEMENTS.map((achievement, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start space-x-4 p-6 border-l-2 border-brand-accent/20 hover:border-brand-accent transition-all duration-500 bg-white/[0.01]"
                  >
                    <CheckCircle2 className="w-6 h-6 text-brand-accent shrink-0 mt-1" />
                    <p className="text-lg text-brand-muted font-medium">✔ {achievement}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-40 px-6 md:px-12 text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[120px] -z-10" />
          
          <div className="max-w-3xl mx-auto space-y-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <span className="text-xs uppercase tracking-[0.5em] text-brand-accent">Hire & Contact</span>
              <h2 className="text-5xl md:text-8xl font-serif italic tracking-tighter">Let's <span className="text-gradient">Connect.</span></h2>
              <p className="text-brand-muted">💬 DM me for hiring & management opportunities.</p>
            </motion.div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <motion.div 
                className="glass-card p-8 rounded-3xl flex flex-col items-center space-y-4 w-full md:w-80 relative group"
                whileHover={{ y: -10 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#5865F2]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                <div className="w-16 h-16 rounded-full bg-[#5865F2]/10 flex items-center justify-center relative z-10">
                  <MessageSquare className="w-8 h-8 text-[#5865F2]" />
                </div>
                <div className="text-center relative z-10">
                  <p className="text-[10px] uppercase tracking-widest text-brand-muted mb-1">📩 Discord</p>
                  <h4 className="text-xl font-bold">celestora__</h4>
                </div>
                <button 
                  onClick={copyDiscord}
                  className="relative z-10 flex items-center space-x-2 px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full text-[10px] uppercase tracking-widest transition-all border border-white/10"
                >
                  {copied ? <CheckCircle2 className="w-3 h-3 text-brand-accent" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? "Copied" : "Copy ID"}</span>
                </button>
              </motion.div>

              <div className="text-brand-muted font-serif italic text-2xl hidden md:block opacity-20">or</div>

              <motion.a 
                href="mailto:contact@celestora.com"
                className="glass-card p-8 rounded-3xl flex flex-col items-center space-y-4 w-full md:w-80 group relative"
                whileHover={{ y: -10 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                <div className="w-16 h-16 rounded-full bg-brand-accent/10 flex items-center justify-center group-hover:bg-brand-accent group-hover:text-brand-bg transition-all relative z-10">
                  <ExternalLink className="w-8 h-8" />
                </div>
                <div className="text-center relative z-10">
                  <p className="text-[10px] uppercase tracking-widest text-brand-muted mb-1">Email</p>
                  <h4 className="text-xl font-bold">Direct Message</h4>
                </div>
                <div className="text-[10px] uppercase tracking-widest opacity-40 relative z-10">Open for opportunities</div>
              </motion.a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 px-6 md:px-12 border-t border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-4 text-center md:text-left">
            <h4 className="text-2xl font-serif font-bold tracking-tighter text-gradient">CELESTORA.</h4>
            <p className="text-[10px] uppercase tracking-widest text-brand-muted">Elite Minecraft Server Management Specialist</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end space-y-4">
            <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-brand-muted">
              <span>Made With</span>
              <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" />
              <span>By Choice_xd</span>
            </div>
            <div className="text-[10px] uppercase tracking-widest text-brand-muted opacity-40">
              CELESTORA © 2026 • All Rights Reserved
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
