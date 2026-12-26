import { useRef, useState, type FormEvent } from 'react'
import { EMAIL } from './content'

const SUBJECTS = ['General enquiry', 'Research collaboration', 'Lecture or workshop invitation', 'Publications and editing', 'Teaching and academic opportunities', 'Books and creative writing']
const HINT = 'The message opens in the chosen app, ready to send.'
type Key = 'name' | 'email' | 'text'
const EMPTY: Record<Key, string> = { name: 'Enter your name', email: 'Enter your email address', text: 'Write a message' }
const E = encodeURIComponent

export default function Contact() {
  const [v, setV] = useState({ name: '', email: '', text: '', subject: SUBJECTS[0] })
  const [bad, setBad] = useState<Partial<Record<Key, string>>>({})
  const [status, setStatus] = useState(HINT)
  const [copied, setCopied] = useState('')
  const form = useRef<HTMLFormElement>(null)

  const problem = (k: Key, value: string) => !value.trim() ? EMPTY[k] : k === 'email' && !/^\S+@\S+\.\S+$/.test(value.trim()) ? 'Enter a full address, such as name@example.com' : undefined
  const change = (e: { target: { name: string; value: string } }) => {
    const k = e.target.name as Key, value = e.target.value
    setV({ ...v, [k]: value }); setStatus(HINT)
    if (bad[k]) setBad({ ...bad, [k]: problem(k, value) })
  }
  const props = (k: Key) => ({
    name: k, value: v[k], onChange: change, className: 'field', 'aria-invalid': !!bad[k], 'aria-describedby': `${k}-error`,
    onBlur: () => { if (v[k]) setBad({ ...bad, [k]: problem(k, v[k]) }) },
  })
  const error = (k: Key) => <span id={`${k}-error`} className="mt-1 block text-[15px] text-[#a3261c]">{bad[k]}</span>

  const name = v.name.trim()
  const body = `Dear Dr. Divya Hariharan,\n\n${v.text.trim()}\n\nRegards,\n${name}\n${v.email.trim()}`
  const subject = v.subject + (name ? ` from ${name}` : '')
  const send: [string, string, string][] = [
    ['Send on WhatsApp', 'WhatsApp', `https://wa.me/96876451530?text=${E(`Subject: ${v.subject}\n\n${body}`)}`],
    ['Send with Gmail', 'Gmail', `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${E(subject)}&body=${E(body)}`],
    ['Use another email app', 'your email app', `mailto:${EMAIL}?subject=${E(subject)}&body=${E(body.replace(/\n/g, '\r\n'))}`],
  ]
  const check = (e: { preventDefault(): void }, app: string) => {
    const found = Object.fromEntries((['name', 'email', 'text'] as Key[]).map(k => [k, problem(k, v[k])])) as typeof bad
    setBad(found)
    const first = (['name', 'email', 'text'] as Key[]).find(k => found[k])
    if (first) { e.preventDefault(); form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus() }
    else setStatus(`Opening ${app}. Press send there to deliver the message.`)
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied('Email address copied') } catch { setCopied('Select the address to copy it') }
    setTimeout(() => setCopied(''), 2000)
  }

  return (
    <footer id="contact" data-spy className="border-t border-rule">
      <div className="wrap grid12 gap-y-14 pb-8 pt-20 lg:pt-32">
        <div className="col-span-12 lg:col-span-6">
          <h2 className="text-[clamp(44px,5vw,72px)]! leading-[1.04]!">Write to <i>Divya</i></h2>
          <p className="mt-6 max-w-[42ch] text-stone">Enquiries about lectures, workshops, publications and research collaboration are welcome.</p>
          <p className="mt-10 break-words font-serif text-[clamp(24px,2.4vw,34px)] font-light leading-[1.5] tracking-[-.02em]"><a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><a className="link" href="tel:+96876451530">+968 7645 1530</a></p>
          <button className="btn mt-7" onClick={copy}>{copied || 'Copy email address'}</button>
        </div>
        <form ref={form} noValidate onSubmit={(e: FormEvent) => e.preventDefault()} className="col-span-12 grid gap-7 lg:col-span-5 lg:col-start-8" aria-label="Send a message">
          <label className="font-medium">Full name<input {...props('name')} type="text" autoComplete="name" />{error('name')}</label>
          <label className="font-medium">Email address<input {...props('email')} type="email" autoComplete="email" />{error('email')}</label>
          <label className="font-medium">Subject<select name="subject" value={v.subject} onChange={change} className="field">{SUBJECTS.map(s => <option key={s}>{s}</option>)}</select></label>
          <label className="font-medium">Message<textarea {...props('text')} rows={5} />{error('text')}</label>
          <div className="grid gap-3 sm:grid-cols-2">{send.map(([label, app, href], i) => <a key={app} href={href} target={i < 2 ? '_blank' : undefined} rel="noopener" onClick={e => check(e, app)} className={`btn ${i ? '' : 'solid sm:col-span-2'}`}>{label}</a>)}</div>
          <p role="status" className="text-[15px] text-stone">{status}</p>
        </form>
        <div className="col-span-12 mt-6 flex flex-wrap items-center justify-between gap-x-8 border-t border-rule pt-5"><p className="label">Muscat, Sultanate of Oman</p><a className="link py-2.5" href="#top">Back to top</a></div>
      </div>
    </footer>
  )
}
