import { URL_RE } from '../lib/geo'

export default function Linked({ text }) {
  return text.split(URL_RE).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part} target="_blank" rel="noopener" className="link break-all">
        {part}
      </a>
    ) : (
      part
    ),
  )
}
