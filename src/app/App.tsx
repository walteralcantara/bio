import { motion } from 'motion/react';
import { Github, Linkedin, Globe, Mail, FileUser } from 'lucide-react';
import { ThemeToggle } from '@/app/components/ThemeToggle';
import { LinkCard } from '@/app/components/LinkCard';
import profileImage from '@/app/assets/profile.jpg';

const links = [
  {
    href: 'https://github.com/walteralcantara/',
    icon: Github,
    title: 'GitHub',
    description: 'Check out my projects and contributions',
  },
  {
    href: 'https://linkedin.com/in/walteralcantara/',
    icon: Linkedin,
    title: 'LinkedIn',
    description: "Let's connect professionally",
  },
  {
    href: 'https://walteralcantara.dev/',
    icon: Globe,
    title: 'Portfolio',
    description: 'View my work and experience',
  },
  {
    href: 'https://cv.walteralcantara.dev/',
    icon: FileUser,
    title: 'Resume',
    description: 'Download my resume',
  },
];

export default function App() {
  return (
    <div className='min-h-screen bg-background text-foreground'>
      <ThemeToggle />

      <div className='max-w-2xl mx-auto px-6 py-12 md:py-20'>
        <motion.div
          className='text-center mb-12'
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className='relative w-32 h-32 mx-auto mb-6'
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 20,
              delay: 0.1,
            }}
          >
            <div className='absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 rounded-full animate-pulse' />
            <motion.img
              whileHover={{
                rotate: [0, 10, -10, 0],
                transition: {
                  duration: 1,
                },
              }}
              src={profileImage}
              alt='Walter Alcantara'
              className='relative w-full h-full rounded-full object-cover border-4 border-background'
            />
          </motion.div>

          <motion.h1
            className='mb-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            whileHover={{
              scale: 1.2,
            }}
          >
            Walter Alcantara
          </motion.h1>

          <motion.a
            href='mailto:waltermalcantara@gmail.com'
            className='inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
          >
            <Mail className='w-4 h-4' />
            <span>waltermalcantara@gmail.com</span>
          </motion.a>
        </motion.div>

        <div className='space-y-4 mb-16'>
          {links.map((link, index) => (
            <LinkCard key={link.href} {...link} index={index} />
          ))}
        </div>

        <motion.footer
          className='text-center text-sm text-muted-foreground'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p>
            Made with{' '}
            <motion.span
              className='inline-block text-red-500'
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              ❤️
            </motion.span>{' '}
            by me
          </p>
        </motion.footer>
      </div>
    </div>
  );
}
