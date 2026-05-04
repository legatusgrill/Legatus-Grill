import { motion } from "motion/react";
import { Instagram, MessageCircle, Music2, ExternalLink, ChevronRight } from "lucide-react";

interface LinkCardProps {
  title: string;
  description: string;
  image: string;
  url: string;
  cta?: string;
}

const LinkCard = ({ title, description, image, url, cta = "Acessar →" }: LinkCardProps) => {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className="group flex items-center justify-between bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 transition-all duration-300 hover:border-brand-red/50 hover:shadow-[0_0_20px_rgba(255,42,42,0.2)]"
    >
      <div className="flex flex-col flex-1 pr-4">
        <h3 className="font-semibold text-white text-lg group-hover:text-brand-red transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-400 mb-2 line-clamp-2">
          {description}
        </p>
        <span className="text-xs font-bold text-brand-red uppercase tracking-wider flex items-center gap-1">
          {cta}
        </span>
      </div>
      
      <div className="relative w-24 h-24 flex-shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-xl border border-white/5 group-hover:contrast-125 transition-all duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-brand-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.a>
  );
};

const SocialIcon = ({ icon: Icon, url, label }: { icon: any, url: string, label: string }) => (
  <motion.a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    whileHover={{ scale: 1.2, color: "#ff2a2a" }}
    className="text-gray-500 transition-colors p-2"
  >
    <Icon size={24} />
  </motion.a>
);

export default function App() {
  const links = [
    {
      title: "Menu Premium Grill",
      description: "Confira nossa seleção exclusiva de cortes nobres preparados na brasa.",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=300&h=300&auto=format&fit=crop",
      url: "#",
      cta: "Ver Cardápio →"
    },
    {
      title: "Reserva VIP",
      description: "Garanta sua mesa para uma experiência gastronômica inesquecível.",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=300&h=300&auto=format&fit=crop",
      url: "#",
      cta: "Reservar Agora →"
    },
    {
      title: "Eventos Exclusivos",
      description: "Participe de nossas noites temáticas com chefs convidados.",
      image: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=300&h=300&auto=format&fit=crop",
      url: "#"
    },
    {
      title: "Clube do Fogo",
      description: "Assine nossa newsletter e receba convites para degustações privadas.",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=300&h=300&auto=format&fit=crop",
      url: "#",
      cta: "Participar →"
    }
  ];

  return (
    <div className="min-h-screen bg-brand-black relative overflow-x-hidden selection:bg-brand-red/30">
      {/* Background Glow Effects */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-red/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[300px] h-[300px] bg-brand-dark-red/5 blur-[100px] rounded-full pointer-events-none" />

      <main className="relative z-10 max-w-md mx-auto px-6 py-12 flex flex-col items-center">
        {/* Profile Header */}
        <header className="text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative inline-block mb-6"
          >
            {/* Animated Glow Border */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-red via-orange-500 to-brand-dark-red animate-spin-slow blur-md opacity-70" />
            <div className="relative w-28 h-28 rounded-full p-1 bg-brand-black">
              <img
                src="https://images.unsplash.com/photo-1583394238235-941f9965c26a?q=80&w=200&h=200&auto=format&fit=crop"
                alt="Profile"
                className="w-full h-full rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-white mb-1 tracking-tight"
          >
            The Grill Master
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 font-medium"
          >
            Premium Steakhouse & Experience
          </motion.p>
        </header>

        {/* Links List */}
        <section className="w-full space-y-4 mb-12">
          {links.map((link, index) => (
            <motion.div
              key={link.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <LinkCard {...link} />
            </motion.div>
          ))}
        </section>

        {/* Footer Socials */}
        <footer className="w-full flex flex-col items-center gap-6">
          <div className="flex items-center gap-4">
            <SocialIcon icon={Instagram} url="#" label="Instagram" />
            <SocialIcon icon={MessageCircle} url="#" label="WhatsApp" />
            <SocialIcon icon={Music2} url="#" label="TikTok" />
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-[10px] text-gray-600 uppercase tracking-[0.2em] font-bold"
          >
            © 2026 Premium Grill Experience
          </motion.div>
        </footer>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}} />
    </div>
  );
}
