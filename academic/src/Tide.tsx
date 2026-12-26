/** A moving water line where one surface meets the next. Takes the text colour. */
const PATH = 'M0 30C100 0 200 0 300 30S500 60 600 30 800 0 900 30 1100 60 1200 30 1400 0 1500 30 1700 60 1800 30 2000 0 2100 30 2300 60 2400 30V61H0Z'
export default function Tide({ className }: { className: string }) {
  return (
    <svg className={`tide ${className}`} viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" fill="currentColor">
      <path d={PATH} opacity=".45" /><path d={PATH} />
    </svg>
  )
}
