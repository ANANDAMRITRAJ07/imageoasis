import { site } from '../data/site'

const text = `Found by ${site.name}. Picked by you. `

export default function BigMarquee() {
  return (
    <div aria-hidden="true" className="select-none overflow-hidden py-10">
      <div className="marquee-track display whitespace-nowrap text-[clamp(5rem,16vw,15rem)] text-ink/[0.07]">
        <span className="pr-10">{text.repeat(3)}</span>
        <span className="pr-10">{text.repeat(3)}</span>
      </div>
    </div>
  )
}