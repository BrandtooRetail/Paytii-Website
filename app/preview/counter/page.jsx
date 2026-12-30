import Counter from './Counter'
import './counter.css'

export const metadata = {
  title: 'Both sides of the counter | PAYTII',
  robots: { index: false, follow: false },
}

export default function Page() {
  return <Counter />
}
