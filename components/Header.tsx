import React from 'react'

const navItems = ['Bosh sahifa', 'TV', 'Filmlar', 'Seriallar', 'Multfilmlar', 'Anime', 'Live', 'Tariflar']
const actionItems = ['Search', 'Settings', 'Alerts', 'UZ', 'Exit']

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="flex items-center justify-between gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <a href="#home" className="itv-logo shrink-0" aria-label="ITV home">
            ITV
          </a>
          <nav className="hidden min-w-0 items-center gap-7 lg:flex">
            {navItems.map((item, index) => (
              <a
                key={item}
                href={index === 0 ? '#home' : `#${item.toLowerCase()}`}
                className={[
                  'whitespace-nowrap text-[19px] font-bold transition',
                  index === 0 ? 'text-white' : 'text-white/45 hover:text-white/80',
                ].join(' ')}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {actionItems.map((item) => (
            <button
              key={item}
              className="header-action"
              aria-label={item}
              title={item}
            >
              {item === 'Search' && <span className="icon-search" />}
              {item === 'Settings' && <span className="icon-gear">%</span>}
              {item === 'Alerts' && <span className="icon-bell" />}
              {item === 'UZ' && <span className="text-[20px] font-black">UZ</span>}
              {item === 'Exit' && <span className="icon-exit" />}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
