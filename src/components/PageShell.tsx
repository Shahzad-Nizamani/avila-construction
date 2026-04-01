import type { PropsWithChildren } from 'react'
import { motion } from 'framer-motion'
import { Seo } from './Seo'
import { pageVariants } from '../lib/motion'

interface PageShellProps extends PropsWithChildren {
  title: string
  description: string
}

export function PageShell({ title, description, children }: PageShellProps) {
  return (
    <>
      <Seo title={title} description={description} />
      <motion.main
        id="main-content"
        className="overflow-x-clip pt-24"
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {children}
      </motion.main>
    </>
  )
}
