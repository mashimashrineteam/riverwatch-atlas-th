import { ChevronDown, FolderGit2, Mail, Users } from 'lucide-react'
import { useI18n } from '../i18n'
import TEAM from '../config/team.config'

export default function TeamCard() {
  const { t, tr } = useI18n()
  const contact = TEAM.contact && (TEAM.contact.includes('@') ? `mailto:${TEAM.contact}` : TEAM.contact)
  return (
    <details className="floating group text-xs">
      <summary className="disclosure p-2">
        <Users className="size-3.5" aria-hidden="true" />
        <span className="eyebrow flex-1">{t('team')}</span>
        <ChevronDown className="size-3.5 text-faint transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="max-h-[50vh] space-y-2 overflow-y-auto divider p-2">
        {tr(TEAM.about) && <p className="text-body">{tr(TEAM.about)}</p>}
        <ul className="space-y-1.5">
          {TEAM.members.map(m => (
            <li key={tr(m.name)}>
              {m.link ? (
                <a className="link font-medium" href={m.link} target="_blank" rel="noopener">
                  {tr(m.name)}
                </a>
              ) : (
                <p className="font-medium">{tr(m.name)}</p>
              )}
              {(tr(m.role) || tr(m.affiliation)) && (
                <p className="subtle">{[tr(m.role), tr(m.affiliation)].filter(Boolean).join(' · ')}</p>
              )}
            </li>
          ))}
        </ul>
        {(contact || TEAM.repo) && (
          <div className="divider space-y-1 pt-2">
            {contact && (
              <a className="link flex items-center gap-1.5" href={contact} target="_blank" rel="noopener">
                <Mail className="size-3.5" aria-hidden="true" />
                {TEAM.contact}
              </a>
            )}
            {TEAM.repo && (
              <a className="link flex items-center gap-1.5" href={TEAM.repo} target="_blank" rel="noopener">
                <FolderGit2 className="size-3.5" aria-hidden="true" />
                {t('sourceCode')}
              </a>
            )}
          </div>
        )}
      </div>
    </details>
  )
}
