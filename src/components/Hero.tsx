import photo from '../assets/photo.png'
import Split from './Split'
import Reveal from './Reveal'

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
        <div className="col lc" />
        <div className="fig">
          <img id="pimg" src={photo} alt="Portrait of Divya Hariharan smiling in a beige blazer" width={800} height={944} />
        </div>
        <div className="col rc" />
      </div>
    </section>
  )
}
