import photo from '../assets/photo.png'
import { INTERESTS } from '../data'
import Split from './Split'
import Reveal from './Reveal'

const Item = ({ t, delay }: { t: string; delay: number }) => (
  <Reveal as="li" className="ri" delay={delay}>{t}</Reveal>
)

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Split as="h1" className="name" immediate>
        <span className="ln" id="l1">Divya</span>
        <span className="ln l2" id="l2">Hariharan</span>
      </Split>

      <Reveal className="title-below" delay={200}>
        <p>Academic Portfolio</p>
      </Reveal>

      <div className="cols">
        <div className="col lc">
          <ul className="ri-col" aria-label="Research interests">
            <Reveal as="li" className="ri ri-h" delay={260}>Research interests</Reveal>
            {INTERESTS.slice(0, 3).map((t, i) => <Item key={t} t={t} delay={340 + i * 90} />)}
          </ul>
        </div>

        <div className="fig">
          <img id="pimg" src={photo} alt="Portrait of Divya Hariharan smiling in a beige blazer" width={800} height={944} />
        </div>

        <div className="col rc">
          <ul className="ri-col" aria-hidden="true">
            {INTERESTS.slice(3).map((t, i) => <Item key={t} t={t} delay={380 + i * 90} />)}
          </ul>
        </div>
      </div>

      <ul className="ri-m" aria-label="Research interests">
        {INTERESTS.map(t => <li key={t}>{t}</li>)}
      </ul>

    </section>
  )
}
