import { Link } from 'react-router-dom'
import { Facebook, Instagram, Youtube } from 'lucide-react'

// Fill in the addresses to turn the icons into links
const socialLinks = [
  { name: 'Facebook', Icon: Facebook, url: '' },
  { name: 'Instagram', Icon: Instagram, url: '' },
  { name: 'YouTube', Icon: Youtube, url: '' },
]

const iconClass = 'flex size-11 items-center justify-center rounded-full border border-leaf-line'

export const Footer = () => (
  <footer className="mt-24 bg-leaf text-white">
    <div className="wrap flex flex-col gap-10 pt-14 pb-10">
      <div className="flex flex-wrap justify-between gap-8">
        <div className="flex flex-col gap-1.5">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center font-display text-[25px] font-bold tracking-[-0.02em]"
          >
            MRecipes
          </Link>
          <a href="mailto:info@mrecipes.sk" className="inline-flex min-h-11 items-center text-base underline">
            info@mrecipes.sk
          </a>
        </div>
        <div className="flex flex-col gap-1.5">
          <p className="flex min-h-11 items-center text-base font-semibold">Sleduj ma</p>
          <div className="flex gap-2.5">
            {socialLinks.map(({ name, Icon, url }) =>
              url ? (
                <a key={name} href={url} aria-label={name} target="_blank" rel="noreferrer" className={iconClass}>
                  <Icon aria-hidden size={20} strokeWidth={1.8} />
                </a>
              ) : (
                <span key={name} role="img" aria-label={name} className={iconClass}>
                  <Icon aria-hidden size={20} strokeWidth={1.8} />
                </span>
              )
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-[#34594b] pt-6 text-sm text-[#c6d6cd]">
        <p className="max-w-[620px] flex-[1_1_320px]">
          © MRecipes.sk. Akékoľvek šírenie obsahu stránky alebo jej častí v akejkoľvek forme je zakázané a autorsky
          chránené.
        </p>
        <Link to="/privacypolicy" className="text-white underline">
          Zásady ochrany osobných údajov
        </Link>
      </div>
    </div>
  </footer>
)
