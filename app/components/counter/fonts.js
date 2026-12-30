import { Archivo, Instrument_Serif, JetBrains_Mono } from 'next/font/google'

export const display = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--cx-display', display: 'swap' })
export const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--cx-serif', display: 'swap' })
export const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--cx-mono', display: 'swap' })
