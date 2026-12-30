import { display, serif, mono } from '../counter/fonts'
import VerifyRun from './VerifyRun'
import './verify.css'

export default function VerifySection() {
  return <VerifyRun fontClassName={`${display.variable} ${serif.variable} ${mono.variable}`} />
}
