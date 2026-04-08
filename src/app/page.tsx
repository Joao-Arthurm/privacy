'use client';

import { useState } from 'react';
import siteConfig from '@/data/profile.json';

/* ── SVG oficial do selo de verificado (exato do usuário) ── */
const VerifiedBadge = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 512 512" width={size} height={size} style={{ marginLeft: '2px', flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' }}>
    <path fill="#F4943E" d="M190.6 71.4C203 47.9 227.7 32 256 32s53 15.9 65.4 39.4c3.6 6.8 11.5 10.1 18.8 7.8c25.4-7.8 54.1-1.6 74.1 18.4s26.2 48.7 18.4 74.1c-2.3 7.3 1 15.2 7.8 18.8C464.1 203 480 227.7 480 256s-15.9 53-39.4 65.4c-6.8 3.6-10.1 11.5-7.8 18.8c7.8 25.4 1.6 54.1-18.4 74.1s-48.7 26.2-74.1 18.4c-7.3-2.3-15.2 1-18.8 7.8C309 464.1 284.3 480 256 480s-53-15.9-65.4-39.4c-3.6-6.8-11.5-10.1-18.8-7.8c-25.4 7.8-54.1 1.6-74.1-18.4s-26.2-48.7-18.4-74.1c2.3-7.3-1-15.2-7.8-18.8C47.9 309 32 284.3 32 256s15.9-53 39.4-65.4c6.8-3.6 10.1-11.5 7.8-18.8c-7.8-25.4-1.6-54.1 18.4-74.1s48.7-26.2 74.1-18.4c7.3 2.3 15.2-1 18.8-7.8zM256 0c-36.1 0-68 18.1-87.1 45.6c-33-6-68.3 3.8-93.9 29.4s-35.3 60.9-29.4 93.9C18.1 188 0 219.9 0 256s18.1 68 45.6 87.1c-6 33 3.8 68.3 29.4 93.9s60.9 35.3 93.9 29.4C188 493.9 219.9 512 256 512s68-18.1 87.1-45.6c33 6 68.3-3.8 93.9-29.4s35.3-60.9 29.4-93.9C493.9 324 512 292.1 512 256s-18.1-68-45.6-87.1c6-33-3.8-68.3-29.4-93.9s-60.9-35.3-93.9-29.4C324 18.1 292.1 0 256 0zM363.3 203.3c6.2-6.2 6.2-16.4 0-22.6s-16.4-6.2-22.6 0L224 297.4l-52.7-52.7c-6.2-6.2-16.4-6.2-22.6 0s-6.2 16.4 0 22.6l64 64c6.2 6.2 16.4 6.2 22.6 0l128-128z" />
  </svg>
);

export default function Home() {
  const [activeTab, setActiveTab] = useState('posts');
  const [promoOpen, setPromoOpen] = useState(true);
  const [isBioExpanded, setIsBioExpanded] = useState(false);

  const [isPixModalOpen, setIsPixModalOpen] = useState(false);
  const [pixData, setPixData] = useState<any>(null);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const savedProfile = siteConfig?.profile || {};
  const blankImg = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
  const p = {
    name: savedProfile.name || '',
    username: savedProfile.username || '',
    bio: savedProfile.bio || '',
    avatar: savedProfile.avatar || blankImg,
    banner: savedProfile.banner || blankImg
  };
  const config: any = siteConfig?.apiConfig || null;
  const plans = siteConfig?.plans && siteConfig.plans.length >= 3 ? siteConfig.plans : [
    { title: '1 mês', price: 9.90, discount: '' },
    { title: '3 meses', price: 15.90, discount: '(5% off )' },
    { title: '6 meses', price: 49.90, discount: '(10% off )' },
  ];

  const handleCheckout = async (plan: any) => {
    setSelectedPlan(plan);
    setPixData({ qrCode: '', pixCode: 'Gerando...' });
    setIsPixModalOpen(true);
    try {
      const resp = await fetch('/api/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: plan.price,
          description: `Assinatura Privacy - ${plan.title}`,
          customer: { name: 'Cliente', email: 'c@t.com', document: '12345678909', phone: '11999999999' }
        })
      });
      const data = await resp.json();
      if (data.success) setPixData(data);
      else { alert('Erro: ' + (data.error || 'Falha')); setIsPixModalOpen(false); }
    } catch (e) { alert('Erro ao conectar.'); setIsPixModalOpen(false); }
  };
  const fmt = (v: any) => `R$ ${Number(v || 0).toFixed(2).replace('.', ',')}`;

  return (
    <>
      {/* ═══ NAVBAR ═══ */}
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="navbar-spacer" />
          <div className="navbar-logo">
            <img src="/assets/logo-black.svg" alt="privacy" />
          </div>
          <div className="navbar-actions">
            <button className="globe-btn" aria-label="Idioma">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" fill="none" viewBox="0 0 496 512">
                <path d="M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm193.2 152h-82.5c-9-44.4-24.1-82.2-43.2-109.1 55 18.2 100.2 57.9 125.7 109.1zM336 256c0 22.9-1.6 44.2-4.3 64H164.3c-2.7-19.8-4.3-41.1-4.3-64s1.6-44.2 4.3-64h167.4c2.7 19.8 4.3 41.1 4.3 64zM248 40c26.9 0 61.4 44.1 78.1 120H169.9C186.6 84.1 221.1 40 248 40zm-67.5 10.9c-19 26.8-34.2 64.6-43.2 109.1H54.8c25.5-51.2 70.7-90.9 125.7-109.1zM32 256c0-22.3 3.4-43.8 9.7-64h90.5c-2.6 20.5-4.2 41.8-4.2 64s1.5 43.5 4.2 64H41.7c-6.3-20.2-9.7-41.7-9.7-64zm22.8 96h82.5c9 44.4 24.1 82.2 43.2 109.1-55-18.2-100.2-57.9-125.7-109.1zM248 472c-26.9 0-61.4-44.1-78.1-120h156.2c-16.7 75.9-51.2 120-78.1 120zm67.5-10.9c19-26.8 34.2-64.6 43.2-109.1h82.5c-25.5 51.2-70.7 90.9-125.7 109.1zM363.8 320c2.6-20.5 4.2-41.8 4.2-64s-1.5-43.5-4.2-64h90.5c6.3 20.2 9.7 41.7 9.7 64s-3.4 43.8-9.7 64h-90.5z" fill="#676767"/>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* ═══ MAIN ═══ */}
      <main className="main-content">

        {/* ── Profile Card ── */}
        <div className="profile-card">
          <div className="banner">
            <img src={p.banner} alt="Banner" className="banner-img" />
          </div>

          <div className="profile-header">
            <div className="avatar-wrapper">
              <img src={p.avatar} alt="Avatar" className="avatar-img" />
            </div>
            <div className="stats-row">
              <div className="stat-item">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                <span>534</span>
              </div>
              <div className="stat-item">
                <svg className="svg-inline--fa fa-media-play stat-icon" aria-hidden="true" focusable="false" data-prefix="fak" data-icon="media-play" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" style={{width: '17px'}}><path fill="currentColor" d="M576 182.9l0 256c0 20.2-16.3 36.6-36.6 36.6l-438.9 0c-20.2 0-36.6-16.3-36.6-36.6l0-256 512 0zm0-36.6l-111.3 0 99.8-99.8c7.1 6.6 11.5 16.1 11.5 26.6l0 73.1zm-285 0l109.7-109.7 122.1 0-109.7 109.7-122.1 0zm-51.8 0l-121.9 0 109.7-109.7 122.1 0-109.7 109.7-.1 0zM100.5 36.6l74.7 0-109.7 109.7-1.6 0 0-73.1c0-20.2 16.3-36.6 36.6-36.6zm512 109.7l0-73.1C612.6 32.8 579.8 0 539.4 0L100.5 0C60.2 0 27.4 32.8 27.4 73.1l0 73.1 0 18.3 0 18.3 0 256c0 40.3 32.8 73.1 73.1 73.1l438.9 0c40.3 0 73.1-32.8 73.1-73.1l0-256 0-18.3 0-18.3zM274.4 221.9c-5.6-3.3-12.7-3.3-18.4-.1s-9.3 9.3-9.3 15.9l0 182.9c0 6.5 3.5 12.6 9.3 15.9s12.7 3.2 18.4-.1l155.4-91.4c5.6-3.3 9-9.3 9-15.8s-3.4-12.5-9-15.8L274.4 221.9zM384.4 329.1l-101 59.4 0-118.9 101 59.4z"></path></svg>
                <span>85</span>
              </div>
              <div className="stat-item">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><path d="M12 15v2"/></svg>
                <span>30</span>
              </div>
              <div className="stat-item">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                <span>2.4K</span>
              </div>
            </div>
          </div>

          <div className="profile-info">
            <div className="profile-name-row">
              <h1 className="profile-name">{p.name}</h1>
              <VerifiedBadge />
            </div>
            <p className="profile-username">@{p.username}</p>

            <div className="profile-bio">
              <p className="bio-text" style={!isBioExpanded ? {
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical' as any,
                overflow: 'hidden'
              } : undefined}>
                {p.bio}
              </p>
            </div>
            {!isBioExpanded && <a onClick={() => setIsBioExpanded(true)} className="read-more">Ler mais</a>}
            {isBioExpanded && <a onClick={() => setIsBioExpanded(false)} className="read-more">Ler menos</a>}

            {/* Social Icons */}
            <div className="social-icons">
              <a className="social-icon" aria-label="Instagram">
                <i className="fab fa-instagram" />
              </a>
              <a className="social-icon" aria-label="X">
                <i className="fab fa-x-twitter" />
              </a>
              <a className="social-icon" aria-label="TikTok">
                <i className="fab fa-tiktok" />
              </a>
            </div>

            {/* Subscriptions */}
            <div className="subscriptions-section">
              <h2 className="subscriptions-title">Assinaturas</h2>
              <button className="sub-btn" onClick={() => handleCheckout(plans[0])}>
                <span className="sub-period">{plans[0].title}</span>
                <span className="sub-price">{fmt(plans[0].price)}</span>
              </button>

              <div className="promotions-section">
                <div className="promotions-header" onClick={() => setPromoOpen(!promoOpen)}>
                  <span className="promotions-title">Promoções</span>
                  <svg className="chevron-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: promoOpen ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.3s' }}>
                    <polyline points="18 15 12 9 6 15"/>
                  </svg>
                </div>
                <div style={{
                  maxHeight: promoOpen ? '300px' : '0', opacity: promoOpen ? 1 : 0,
                  overflow: 'hidden', transition: 'max-height 0.3s, opacity 0.3s',
                  display: 'flex', flexDirection: 'column', gap: '6px'
                }}>
                  <button className="sub-btn" onClick={() => handleCheckout(plans[1])}>
                    <span className="sub-period">{plans[1].title} <span className="sub-discount">{plans[1].discount}</span></span>
                    <span className="sub-price">{fmt(plans[1].price)}</span>
                  </button>
                  <button className="sub-btn" onClick={() => handleCheckout(plans[2])}>
                    <span className="sub-period">{plans[2].title} <span className="sub-discount">{plans[2].discount}</span></span>
                    <span className="sub-price">{fmt(plans[2].price)}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Content Tabs ── */}
        <div className="content-tabs">
          <button className={`tab-btn ${activeTab === 'posts' ? 'tab-active' : ''}`} onClick={() => setActiveTab('posts')}>
            <svg className="icon-tab" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" style={{width: '0.75em', marginRight: '8px', fontSize: '16px'}}><path fill="currentColor" d="M64 464c-8.8 0-16-7.2-16-16L48 64c0-8.8 7.2-16 16-16l160 0 0 80c0 17.7 14.3 32 32 32l80 0 0 288c0 8.8-7.2 16-16 16L64 464zM64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-293.5c0-17-6.7-33.3-18.7-45.3L274.7 18.7C262.7 6.7 246.5 0 229.5 0L64 0zm56 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0zm0 96c-13.3 0-24 10.7-24 24s10.7 24 24 24l80 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-80 0z"/></svg>
            <span>270 Postagens</span>
          </button>
          <button className={`tab-btn ${activeTab === 'media' ? 'tab-active' : ''}`} onClick={() => setActiveTab('media')}>
            <svg className="icon-tab" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" style={{width: '1.25em', marginRight: '8px', fontSize: '16px'}}><path fill="currentColor" d="M576 182.9l0 256c0 20.2-16.3 36.6-36.6 36.6l-438.9 0c-20.2 0-36.6-16.3-36.6-36.6l0-256 512 0zm0-36.6l-111.3 0 99.8-99.8c7.1 6.6 11.5 16.1 11.5 26.6l0 73.1zm-285 0l109.7-109.7 122.1 0-109.7 109.7-122.1 0zm-51.8 0l-121.9 0 109.7-109.7 122.1 0-109.7 109.7-.1 0zM100.5 36.6l74.7 0-109.7 109.7-1.6 0 0-73.1c0-20.2 16.3-36.6 36.6-36.6zm512 109.7l0-73.1C612.6 32.8 579.8 0 539.4 0L100.5 0C60.2 0 27.4 32.8 27.4 73.1l0 73.1 0 18.3 0 18.3 0 256c0 40.3 32.8 73.1 73.1 73.1l438.9 0c40.3 0 73.1-32.8 73.1-73.1l0-256 0-18.3 0-18.3zM274.4 221.9c-5.6-3.3-12.7-3.3-18.4-.1s-9.3 9.3-9.3 15.9l0 182.9c0 6.5 3.5 12.6 9.3 15.9s12.7 3.2 18.4-.1l155.4-91.4c5.6-3.3 9-9.3 9-15.8s-3.4-12.5-9-15.8L274.4 221.9zM384.4 329.1l-101 59.4 0-118.9 101 59.4z"/></svg>
            <span>619 Mídias</span>
          </button>
        </div>

        {/* ── Posts Feed (igual imagem 1 do usuário) ── */}
        {activeTab === 'posts' && (
          <div className="tab-content">
              <div className="post-card">
                <div className="post-header">
                  <img src={p.avatar} alt="" className="post-avatar" />
                  <div className="post-author-info">
                    <div className="post-author-name">
                      <span>{p.name}</span>
                      <VerifiedBadge size={14} />
                    </div>
                    <span className="post-author-username">@{p.username}</span>
                  </div>
                  <button className="post-menu-btn" aria-label="Menu">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#999"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>
                  </button>
                </div>
                <div className="post-locked-content">
                  <div className="locked-pattern">
                    <div className="locked-circle lc-1" />
                    <div className="locked-circle lc-2" />
                    <div className="locked-circle lc-3" />
                  </div>
                  <div className="lock-overlay">
                    <svg className="lock-icon" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#67748e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="11" width="16" height="11" rx="2.5"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      <rect x="11" y="15" width="2" height="3" rx="0.5" fill="#67748e" stroke="none"/>
                    </svg>
                  </div>
                  <div className="locked-stats">
                    <div className="locked-stat">
                      <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                      <span>534</span>
                    </div>
                    <div className="locked-stat">
                      <svg className="svg-inline--fa fa-media-play stat-icon" aria-hidden="true" focusable="false" data-prefix="fak" data-icon="media-play" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><path fill="currentColor" d="M576 182.9l0 256c0 20.2-16.3 36.6-36.6 36.6l-438.9 0c-20.2 0-36.6-16.3-36.6-36.6l0-256 512 0zm0-36.6l-111.3 0 99.8-99.8c7.1 6.6 11.5 16.1 11.5 26.6l0 73.1zm-285 0l109.7-109.7 122.1 0-109.7 109.7-122.1 0zm-51.8 0l-121.9 0 109.7-109.7 122.1 0-109.7 109.7-.1 0zM100.5 36.6l74.7 0-109.7 109.7-1.6 0 0-73.1c0-20.2 16.3-36.6 36.6-36.6zm512 109.7l0-73.1C612.6 32.8 579.8 0 539.4 0L100.5 0C60.2 0 27.4 32.8 27.4 73.1l0 73.1 0 18.3 0 18.3 0 256c0 40.3 32.8 73.1 73.1 73.1l438.9 0c40.3 0 73.1-32.8 73.1-73.1l0-256 0-18.3 0-18.3zM274.4 221.9c-5.6-3.3-12.7-3.3-18.4-.1s-9.3 9.3-9.3 15.9l0 182.9c0 6.5 3.5 12.6 9.3 15.9s12.7 3.2 18.4-.1l155.4-91.4c5.6-3.3 9-9.3 9-15.8s-3.4-12.5-9-15.8L274.4 221.9zM384.4 329.1l-101 59.4 0-118.9 101 59.4z"></path></svg>
                      <span>85</span>
                    </div>
                    <div className="locked-stat">
                      <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                      <span>2.4K</span>
                    </div>
                  </div>
                </div>
                <div className="post-actions">
                  <div className="post-actions-left">
                    <button className="action-btn" aria-label="Curtir"><svg className="svg-inline--fa fa-heart action-icon" aria-hidden="true" focusable="false" data-prefix="fal" data-icon="heart" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" style={{width: '20px'}}><path fill="currentColor" d="M244 130.6l-12-13.5-4.2-4.7c-26-29.2-65.3-42.8-103.8-35.8c-53.3 9.7-92 56.1-92 110.3v3.5c0 32.3 13.4 63.1 37.1 85.1L253 446.8c.8 .7 1.9 1.2 3 1.2s2.2-.4 3-1.2L443 275.5c23.6-22 37-52.8 37-85.1v-3.5c0-54.2-38.7-100.6-92-110.3c-38.5-7-77.8 6.6-103.8 35.8l-4.2 4.7-12 13.5c-3 3.4-7.4 5.4-12 5.4s-8.9-2-12-5.4zm34.9-57.1C311 48.4 352.7 37.7 393.7 45.1C462.2 57.6 512 117.3 512 186.9v3.5c0 36-13.1 70.6-36.6 97.5c-3.4 3.8-6.9 7.5-10.7 11l-184 171.3c-.8 .8-1.7 1.5-2.6 2.2c-6.3 4.9-14.1 7.5-22.1 7.5c-9.2 0-18-3.5-24.8-9.7L47.2 299c-3.8-3.5-7.3-7.2-10.7-11C13.1 261 0 226.4 0 190.4v-3.5C0 117.3 49.8 57.6 118.3 45.1c40.9-7.4 82.6 3.2 114.7 28.4c6.7 5.3 13 11.1 18.7 17.6l4.2 4.7 4.2-4.7c4.2-4.7 8.6-9.1 13.3-13.1c1.8-1.5 3.6-3 5.4-4.5z"></path></svg></button>
                    <button className="action-btn" aria-label="Comentar"><svg className="svg-inline--fa fa-comment-outline action-icon" aria-hidden="true" focusable="false" data-prefix="fak" data-icon="comment-outline" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 486 512" style={{width: '20px'}}><path fill="currentColor" d="M442.4 256c0-110.1-89.3-199.4-199.4-199.4S43.6 145.9 43.6 256c0 42.2 13.1 81.2 35.4 113.4c4.9 7.1 6.5 16.2 3.9 24.7l-1.4 3.6L54.7 455.4H243c110.1 0 199.4-89.3 199.4-199.4zm32.3 0C474.7 384 371 487.7 243 487.7H48.1c-21.2 0-34.5-22.4-25-40.9H23l28.2-60.8C26 349 11.3 304.2 11.3 256C11.3 128 115 24.3 243 24.3S474.7 128 474.7 256z"></path></svg></button>
                    <button className="action-btn" aria-label="Gorjeta"><svg className="svg-inline--fa fa-circle-dollar action-icon" aria-hidden="true" focusable="false" data-prefix="fal" data-icon="circle-dollar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" style={{width: '20px'}}><path fill="currentColor" d="M480 256A224 224 0 1 0 32 256a224 224 0 1 0 448 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zM272 120v23c13.5 1 26.6 4.6 39.6 8.3c1.5 .4 3.1 .9 4.6 1.3c8.5 2.4 13.5 11.2 11.2 19.7s-11.2 13.5-19.7 11.2c-2.4-.7-4.8-1.4-7.2-2.1c-7.5-2.2-15.2-4.4-22.9-5.5c-19.1-2.8-36.6-.4-49.3 5.1c-12.9 5.6-18.6 13.1-19.8 19.5c-1.8 9.8 2.1 16.5 10.2 21.7c10.6 6.8 26.5 11.3 45.8 16.8l.3 .1c17.7 5 38.9 11.1 54.3 21.7c19 13 27.8 33.8 23.6 56.5c-4 21.6-18.9 36-37.8 43.6c-9.9 4-21.1 6.3-33.1 6.9l0 24.2c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-25.9c-8.1-1.3-21.8-5.2-32.4-8.4c-6.9-2.1-13.8-4.3-20.7-6.5c-8.4-2.8-12.9-11.8-10.2-20.2s11.8-12.9 20.2-10.2c6.6 2.2 13.2 4.3 19.9 6.3c11.2 3.4 22.7 6.6 28.1 7.4c19.8 2.9 36.5 1.3 48-3.4c11.2-4.5 16.8-11.3 18.3-19.7c1.9-10.5-1.5-18.4-10.2-24.4c-12-8.2-26.8-12.3-40.9-16.2c-2.3-.6-4.7-1.3-6.9-1.9c-17.1-4.8-37-10.5-51.7-19.9c-8.1-5.2-15.7-12.1-20.5-21.7c-4.9-9.8-6.2-20.8-4-32.8c3.8-20.7 20-35.1 38.6-43.1c7.4-3.2 15.6-5.6 24.3-7.1V120c0-8.8 7.2-16 16-16s16 7.2 16 16z"></path></svg></button>
                  </div>
                  <button className="action-btn" aria-label="Salvar"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" style={{width: '16px'}}><path fill="currentColor" d="M0 48C0 21.5 21.5 0 48 0l0 48 0 393.4 130.1-92.9c10.3-7.4 24.2-7.4 34.5 0L346 441.4 346 48 48 48l0-48 298 0c21.2 0 38 16.8 38 38l0 413.4c0 14.9-8.2 28.6-21.3 35.7s-28.8 6.1-40.9-2.6L192 387.8 62.2 484.5c-12.1 8.7-28 9.7-40.9 2.6S0 467.3 0 452.4L0 48z"/></svg></button>
                </div>
              </div>
          </div>
        )}

        {/* ── Media Tab (igual imagem 2 do usuário) ── */}
        {activeTab === 'media' && (
          <div className="tab-content">
            <div className="media-filters-card">
              <div className="media-filters">
                <button className="filter-btn filter-active">Todos</button>
                <button className="filter-btn">Fotos</button>
                <button className="filter-btn">Vídeos</button>
                <button className="filter-btn">Pagos</button>
              </div>
            </div>
            <div className="media-grid">
              {[1,2,3,4,5,6,7,8,9].map(i => (
                <div key={i} className="media-cell">
                  <div className="locked-pattern"><div className="locked-circle lc-1"/><div className="locked-circle lc-2"/><div className="locked-circle lc-3"/></div>
                  <div className="lock-overlay">
                    <svg className="lock-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#67748e" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="11" width="16" height="11" rx="2.5"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      <rect x="11" y="15" width="2" height="3" rx="0.5" fill="#67748e" stroke="none"/>
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* ═══ PIX MODAL ═══ */}
      {isPixModalOpen && (
        <div className="modal-overlay" onClick={() => setIsPixModalOpen(false)}>
          <div className="pix-modal-card" onClick={e => e.stopPropagation()}>
            <button onClick={() => setIsPixModalOpen(false)} className="modal-close" aria-label="Fechar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div className="pix-modal-header">
              <div className="pix-icon-wrapper">
                <img src="/assets/logo-pix-520x520.png" alt="PIX" width="60" height="24" style={{ objectFit: 'contain' }} />
              </div>
              <h3 className="pix-modal-title">Pagamento via PIX</h3>
              <p style={{ fontSize: '13px', color: '#999', marginTop: '4px', fontWeight: 500 }}>Plano {selectedPlan?.title}</p>
            </div>
            <div className="pix-amount">{selectedPlan && fmt(selectedPlan.price)}</div>
            <div className="pix-qr-wrapper">
              {pixData && pixData.pixCode !== 'Gerando...' ? (
                <img 
                  src={(pixData.qrCode && !pixData.qrCode.startsWith('00020') && !pixData.qrCode.startsWith('http') && !pixData.qrCode.startsWith('data:')) 
                        ? `data:image/png;base64,${pixData.qrCode}` 
                        : (pixData.qrCode && (pixData.qrCode.startsWith('data:') || pixData.qrCode.startsWith('http')) && !pixData.qrCode.startsWith('00020'))
                            ? pixData.qrCode
                            : `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(pixData.pixCode)}`
                      } 
                  alt="QR Code PIX" style={{ width: '180px', height: '180px' }} />
              ) : (
                <div style={{ width: '180px', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div className="pix-spinner" />
                </div>
              )}
            </div>
            <div className="pix-code-section">
              <label>PIX Copia e Cola</label>
              <div className="pix-code-row">
                <input readOnly value={pixData?.pixCode || ''} />
                <button onClick={() => navigator.clipboard.writeText(pixData?.pixCode || '')} className="pix-copy-btn">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  Copiar
                </button>
              </div>
            </div>
            <div className="pix-status">
              <div className="pix-spinner" /><span>Aguardando pagamento...</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
