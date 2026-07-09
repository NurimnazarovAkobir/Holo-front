import React from 'react'

const lists = [
  {
    title: 'Biz haqimizda',
    items: ['Kontaktlar', 'Qo\'llab-quvvatlash', 'Tariflar', 'Hamkorlar'],
  },
  {
    title: 'Katalog',
    items: ['TV', 'Filmlar', 'Seriallar', 'Multfilmlar', 'Live', 'Anime', 'UZ Video', 'iTrack.uz'],
  },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {lists.map((list) => (
          <div key={list.title} className="footer-col">
            <h3>{list.title}</h3>
            {list.items.map((item) => (
              <a key={item} href="#home">
                {item}
              </a>
            ))}
          </div>
        ))}

        <div className="footer-col support">
          <h3>Qo'llab-quvvatlash</h3>
          <button className="support-button">Chatga yozish</button>
          <button className="support-button">71-202-4-202</button>
        </div>

        <div className="footer-col apps">
          <h3>Ilovalar</h3>
          <div className="app-grid">
            <div className="app-pill">App Store</div>
            <div className="app-pill">Google Play</div>
            <div className="app-pill">Galaxy Store</div>
            <div className="app-pill">Smart TV</div>
            <div className="app-pill">App Gallery</div>
            <div className="app-pill green">TV приставка</div>
          </div>
        </div>

        <div className="footer-col social">
          <h3>Ijtimoiy tarmoqlar</h3>
          <div className="social-grid">
            <span>t</span>
            <span>◎</span>
            <span>f</span>
            <span>▶</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2015 - 2026 iTV (LLC ALPHAZET TECHNOLOGIES).v1.52.1</span>
        <div>
          <a href="#home">Ommaviy oferta</a>
          <a href="#home">Maxfiylik siyosati</a>
        </div>
      </div>
    </footer>
  )
}
