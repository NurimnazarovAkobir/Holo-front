import React from 'react'

type RowCard = {
  title: string
  subtitle: string
  badge?: string
  bg: string
  tall?: boolean
}

const rows: { title: string; items: RowCard[] }[] = [
  {
    title: 'Eng kutilgan premyeralar',
    items: [
      { title: '34 yillik orzu', subtitle: 'Bepul', badge: 'Yangi', bg: 'linear-gradient(180deg, #0a94d6, #101010 72%)' },
      { title: 'Dacha', subtitle: 'Eksklyuziv', badge: '18+', bg: 'linear-gradient(180deg, #fff 0%, #fafafa 52%, #b90d0d 100%)' },
      { title: '97 modda', subtitle: 'Obuna', badge: '18+', bg: 'linear-gradient(180deg, #31433a, #141414 72%)' },
      { title: 'Payk-Huap', subtitle: 'Obuna', badge: '18+', bg: 'linear-gradient(180deg, #101820, #2f3640 30%, #0e1014 100%)' },
      { title: 'Lag\'mon', subtitle: 'Bepul', badge: '12+', bg: 'linear-gradient(180deg, #f59b2a, #1d1532 78%)' },
      { title: 'FARZ', subtitle: 'Obuna', badge: '12+', bg: 'linear-gradient(180deg, #d5e0e7, #1d4f89 85%)' },
    ],
  },
  {
    title: "Maktab va o'smirlar haqida filmlar",
    items: [
      { title: 'Pape snova 17', subtitle: 'Obuna', badge: '12+', bg: 'linear-gradient(180deg, #ffffff, #f2f2f2 58%, #0f0f0f 100%)' },
      { title: 'Xorosho byt tihoney', subtitle: 'Obuna', badge: '16+', bg: 'linear-gradient(180deg, #10778b, #151515 100%)' },
      { title: 'Shkola roka', subtitle: 'Sotib olish', badge: '12+', bg: 'linear-gradient(180deg, #f6f0ec, #151515 76%)' },
      { title: 'Otlichnica...', subtitle: 'Obuna', badge: '18+', bg: 'linear-gradient(180deg, #0c8a4f, #1c3821 100%)' },
      { title: 'Mojiza', subtitle: 'Obuna', badge: '16+', bg: 'linear-gradient(180deg, #fbdb9f, #4c7d60 100%)' },
      { title: 'Uchitel\' goda', subtitle: 'Obuna', badge: '16+', bg: 'linear-gradient(180deg, #2f88c8, #0b1d3b 100%)' },
    ],
  },
  {
    title: "O'zbek dublyajidagi filmlar",
    items: [
      { title: "O'ga yoki oila 2", subtitle: 'Obuna', badge: '12+', bg: 'linear-gradient(180deg, #f54c4b, #2b0d0d 100%)' },
      { title: 'Sehri chapaqay', subtitle: 'Bepul', badge: '6+', bg: 'linear-gradient(180deg, #ef8f77, #1d2233 100%)' },
      { title: "O'ga yoki oila", subtitle: 'Obuna', badge: '18+', bg: 'linear-gradient(180deg, #f5c44d, #1d1d1d 100%)' },
      { title: 'Lag\'mon', subtitle: 'Bepul', badge: '12+', bg: 'linear-gradient(180deg, #f59b2a, #151515 100%)' },
      { title: 'FARZ', subtitle: 'Obuna', badge: '12+', bg: 'linear-gradient(180deg, #dbe2e7, #235b7e 100%)' },
      { title: 'Dacha', subtitle: 'Sotib olish', badge: '18+', bg: 'linear-gradient(180deg, #fff, #d11515 100%)' },
    ],
  },
]

function RowCardView({ card, tall }: { card: RowCard; tall?: boolean }) {
  return (
    <article className={['content-card', tall ? 'tall' : ''].join(' ')}>
      <div className="content-poster" style={{ background: card.bg }}>
        <div className="poster-badge">{card.badge ?? ''}</div>
        <div className="poster-title">{card.title}</div>
      </div>
      <div className="content-meta">
        <div className="content-name">{card.title}</div>
        <div className={['content-subtitle', card.subtitle === 'Sotib olish' ? 'buy' : ''].join(' ')}>{card.subtitle}</div>
      </div>
    </article>
  )
}

export default function ContentRows() {
  return (
    <section className="content-rails">
      {rows.map((row) => (
        <div key={row.title} className="content-row">
          <div className="content-row-title">
            <h2>{row.title}</h2>
            <span>›</span>
          </div>
          <div className="content-row-grid">
            {row.items.map((card) => (
              <RowCardView key={card.title} card={card} />
            ))}
          </div>
        </div>
      ))}

      <div className="more-button">Ko`proq korsatish</div>
    </section>
  )
}
