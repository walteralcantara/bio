import { motion } from 'motion/react';
import { ExternalLink, LucideIcon } from 'lucide-react';

interface LinkCardProps {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export function LinkCard({
  href,
  icon: Icon,
  title,
  description,
  index,
}: LinkCardProps) {
  return (
    <motion.a
      href={href}
      target='_blank'
      rel='noopener noreferrer'
      className='group relative block w-full p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 overflow-hidden'
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className='absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />

      <div className='relative flex items-center gap-4'>
        <motion.div
          className='flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white'
          whileHover={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 0.5 }}
        >
          <Icon className='w-6 h-6' />
        </motion.div>

        <div className='flex-1 min-w-0'>
          <h3 className='text-lg text-foreground group-hover:text-primary transition-colors duration-200'>
            {title}
          </h3>
          <p className='text-sm text-muted-foreground mt-1'>{description}</p>
        </div>

        <ExternalLink className='w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-200 flex-shrink-0' />
      </div>
    </motion.a>
  );
}
