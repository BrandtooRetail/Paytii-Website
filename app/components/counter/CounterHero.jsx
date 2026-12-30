import { display, serif, mono } from './fonts'
import CounterStage from './CounterStage'

export default function CounterHero() {
  return <CounterStage fontClassName={`${display.variable} ${serif.variable} ${mono.variable}`} />
}
