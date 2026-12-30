import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ProductThumb from '../components/ProductThumb';
import products, { categories, categoryGroups } from '../data/products';
import C from '../colors';

const Shop = () => {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();

  const cat = params.get('cat') || '전체';
  const sub = params.get('sub') || '전체';
  const subcats = categoryGroups[cat] || [];

  const setCat = (c) => setParams(c === '전체' ? {} : { cat: c });   // 상위 카테고리 변경 시 하위 선택은 초기화
  const setSub = (s) => setParams(s === '전체' ? { cat } : { cat, sub: s });

  const list = products.filter(p => {
    if (cat !== '전체' && p.category !== cat && !subcats.includes(p.category)) return false;
    if (sub !== '전체' && p.category !== sub) return false;
    return true;
  });

  return (
    <>
      <PageBanner title="제품 소개" breadcrumb="제품 소개" />

      <section style={{ padding: '70px 40px 110px', background: C.sectionBg }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

          {/* 카테고리 필터 */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: subcats.length ? '14px' : '40px', justifyContent: 'center' }}>
            {categories.map(c => {
              const cSubcats = categoryGroups[c] || [];
              const isActive = cat === c;
              return (
                <button key={c} onClick={() => setCat(c)} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '4px',
                  padding: '10px 24px', fontSize: '14px', fontWeight: '600', borderRadius: '30px', cursor: 'pointer',
                  border: `1px solid ${isActive ? C.navy : C.border}`,
                  background: isActive ? C.navy : C.white,
                  color: isActive ? C.white : C.textSub,
                  transition: 'all 0.2s', fontFamily: 'inherit',
                }}>
                  {c}
                  {cSubcats.length > 0 && <ChevronDown size={14} style={{ opacity: 0.8 }} />}
                </button>
              );
            })}
          </div>

          {/* 하위 카테고리 필터 — 붙어있는 박스형 탭. 개수가 늘어나면 자동으로 줄바꿈된다. */}
          {subcats.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', border: `1px solid ${C.border}`, borderRadius: '10px', overflow: 'hidden', width: 'fit-content', margin: '0 auto 40px' }}>
              {['전체', ...subcats].map((s, i) => (
                <button key={s} onClick={() => setSub(s)} style={{
                  minWidth: '110px', padding: '13px 18px', fontSize: '14px', textAlign: 'center',
                  fontWeight: sub === s ? '700' : '500', cursor: 'pointer', border: 'none',
                  borderRight: i < subcats.length ? `1px solid ${C.border}` : 'none',
                  background: sub === s ? C.sectionBg : C.white,
                  color: sub === s ? C.navy : C.textSub,
                  fontFamily: 'inherit', transition: 'background 0.15s',
                }}>{s}</button>
              ))}
            </div>
          )}

          {/* 상품 그리드 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '26px' }}>
            {list.map(p => (
              <div key={p.id} onClick={() => navigate(`/shop/${p.id}`)} className="soft-card" style={{
                background: C.white, borderRadius: '14px', overflow: 'hidden', cursor: 'pointer',
                border: `1px solid ${C.border}`,
              }}>
                <ProductThumb product={p} radius={0} />
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', color: C.textMain, marginBottom: '10px', lineHeight: '1.4', minHeight: '45px' }}>{p.name}</h3>
                  <p style={{ fontSize: '13px', color: C.textSub, lineHeight: '1.6', marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.desc}</p>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: '700', color: C.navy }}>
                    자세히 보기 <ArrowRight size={15} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Shop;
