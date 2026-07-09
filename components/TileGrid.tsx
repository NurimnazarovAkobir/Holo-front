import React from 'react'

const channels = [
  { name: '3', className: 'logo-three' },
  { name: 'HTB', className: 'logo-ntv' },
  { name: '>>>', className: 'logo-arrows' },
  { name: '>>>', className: 'logo-arrows' },
  { name: '>>>', className: 'logo-arrows' },
  { name: '>>>', className: 'logo-arrows dim' },
  { name: '', className: 'logo-empty', hd: true, wide: true },
  { name: '1 HD', className: 'logo-one', hd: true },
  { name: 'ROSSIYA 1', className: 'logo-russia' },
  { name: '>>>', className: 'logo-arrows', hd: true },
  { name: '>>>', className: 'logo-arrows' },
]

export default function TileGrid() {
  return (
    <section id="tv" className="channel-section">
      <div className="section-title">
        <h2>Telekanallar</h2>
        <span />
      </div>
      <div className="channel-rail">
        {channels.map((channel, index) => (
          <div key={`${channel.className}-${index}`} className={['channel-card', channel.wide ? 'wide' : ''].join(' ')}>
            {channel.hd && <span className="hd-pill">HD</span>}
            <div className={['channel-logo', channel.className].join(' ')}>
              {channel.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
