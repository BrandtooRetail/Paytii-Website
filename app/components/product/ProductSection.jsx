import { display, serif, mono } from '../counter/fonts'
import ProductSpread from './ProductSpread'

export default function ProductSection() {
  const fonts = `${display.variable} ${serif.variable} ${mono.variable}`
  return (
    <>
      <div className={`pd-band ${fonts}`} aria-hidden="true">
        <span>Brand desk <b>Web portal</b></span>
        <span className="pd-band-mid"><i />02 — The product<i /></span>
        <span>Retailer app <b>Mobile</b></span>
      </div>
      <ProductSpread fontClassName={fonts} />
    </>
  )
}
