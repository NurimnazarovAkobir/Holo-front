import React from 'react'

const dots = [1, 2, 3, 4, 5]

export default function HeroCarousel() {
  return (
    <section id="home" className="hero-stage">
      <div className="hero-doodles" />
      <div className="hero-vignette" />

      <div className="hero-copy">
        <div className="title-mark" aria-label="Oga yoki Oila">
          <span>OG&apos;A</span>
          <em>YOKI</em>
          <span>OILA</span>
        </div>

        <div className="rating-row">
          <span>IMDb</span>
          <strong>7</strong>
          <span className="rating-symbol">K</span>
          <strong>6.5</strong>
          <span className="mini-logo">ITV</span>
          <strong>7.3</strong>
        </div>

        <p className="hero-meta">Komediya, 2017, 18+, Qozog&apos;iston</p>

        <div className="hero-actions">
          <button className="watch-button">Ko&apos;rish</button>
          <button className="share-button" aria-label="Share">
            <span />
          </button>
        </div>
      </div>

      <div className="cast-art" aria-hidden="true">
        <div className="person person-left">
          <div className="head" />
          <div className="body" />
          <div className="arm arm-left" />
          <div className="arm arm-right" />
        </div>
        <div className="person person-center">
          <div className="head" />
          <div className="hair" />
          <div className="body" />
          <div className="arm arm-left" />
          <div className="arm arm-right" />
        </div>
        <div className="person person-right">
          <div className="cap" />
          <div className="head" />
          <div className="body" />
          <div className="arm arm-left" />
          <div className="arm arm-right" />
        </div>
      </div>

      <div className="hero-dots" aria-label="Carousel position">
        {dots.map((dot) => (
          <span key={dot} className={dot === 3 ? 'active' : ''}>
            {dot === 3 ? dot : ''}
          </span>
        ))}
      </div>
    </section>
  )
}
