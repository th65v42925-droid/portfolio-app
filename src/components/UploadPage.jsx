import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Upload, Crop, Globe, Lock, Plus, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

const RATIOS = [
  { id: 'free', label: '自由', value: null, css: '4 / 3' },
  { id: '1:1', label: '1:1', value: 1, css: '1 / 1' },
  { id: '3:4', label: '3:4', value: 3 / 4, css: '3 / 4' },
  { id: '4:3', label: '4:3', value: 4 / 3, css: '4 / 3' }
];

const SUGGESTED_TAGS = ['#插畫', '#設計', '#排版', '#手繪', '#角色設計', '#光影參考', '#黑長直'];

export default function UploadPage() {
  const { currentUser, boards, createBoard, addPost, goBack, showToast } = useApp();
  const fileInputRef = useRef(null);
  const imgRef = useRef(null);

  const [sourceUrl, setSourceUrl] = useState('/wallpaper/wp-01.jpg');
  const [ratioId, setRatioId] = useState('3:4');
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedBoardId, setSelectedBoardId] = useState('');
  const [newBoardName, setNewBoardName] = useState('');
  const [showNewBoard, setShowNewBoard] = useState(false);
  const [isPublic, setIsPublic] = useState(true); // 預設為公開

  const myBoards = boards.filter((b) => b.ownerId === currentUser?.id);
  const activeRatio = RATIOS.find((r) => r.id === ratioId) || RATIOS[2];

  useEffect(() => {
    setOffsetX(0);
    setOffsetY(0);
  }, [ratioId, sourceUrl]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSourceUrl(reader.result);
        setZoom(1);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleAddCustomTag = () => {
    const raw = tagInput.trim();
    if (!raw) return;
    const formatted = raw.startsWith('#') ? raw : `#${raw}`;
    if (!selectedTags.includes(formatted)) {
      setSelectedTags((prev) => [...prev, formatted]);
    }
    setTagInput('');
  };

  const handleCreateBoardInline = () => {
    if (!newBoardName.trim()) return;
    const created = createBoard(newBoardName);
    if (created) {
      setSelectedBoardId(created.id);
      setNewBoardName('');
      setShowNewBoard(false);
    }
  };

  const renderCroppedImage = () =>
    new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const targetRatio = activeRatio.value || img.naturalWidth / img.naturalHeight || 3 / 4;
        const outW = 720;
        const outH = Math.round(outW / targetRatio);
        const canvas = document.createElement('canvas');
        canvas.width = outW;
        canvas.height = outH;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#141416';
        ctx.fillRect(0, 0, outW, outH);

        const baseScale = Math.max(outW / img.naturalWidth, outH / img.naturalHeight);
        const drawW = img.naturalWidth * baseScale * zoom;
        const drawH = img.naturalHeight * baseScale * zoom;
        const dx = (outW - drawW) / 2 + (offsetX / 100) * (outW * 0.35);
        const dy = (outH - drawH) / 2 + (offsetY / 100) * (outH * 0.35);

        ctx.drawImage(img, dx, dy, drawW, drawH);
        try {
          resolve({ url: canvas.toDataURL('image/png'), aspectRatio: `${outW} / ${outH}` });
        } catch {
          resolve({ url: sourceUrl, aspectRatio: activeRatio.css });
        }
      };
      img.onerror = () => resolve({ url: sourceUrl, aspectRatio: activeRatio.css });
      img.src = sourceUrl;
    });

  const handlePublish = async () => {
    const extraTags = tagInput
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => (s.startsWith('#') ? s : `#${s}`));
    const mergedTags = Array.from(new Set([...selectedTags, ...extraTags]));

    const cropped = await renderCroppedImage();
    addPost({
      title,
      description,
      tags: mergedTags,
      imageUrl: cropped.url,
      aspectRatio: cropped.aspectRatio,
      isPublic,
      boardId: selectedBoardId || null
    });
    goBack();
  };

  return (
    <div className="modal-page" role="dialog" aria-modal="true" aria-label="發布作品">
      <header className="top-bar" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <button
          type="button"
          onClick={goBack}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}
        >
          <ArrowLeft size={18} />
          <span>退出</span>
        </button>
        <span style={{ fontSize: 15, fontWeight: 700 }}>發布作品</span>
        <button
          type="button"
          onClick={handlePublish}
          style={{
            padding: '6px 14px',
            borderRadius: 'var(--radius-pill)',
            background: 'var(--accent-red)',
            color: '#FFFFFF',
            fontSize: 13,
            fontWeight: 600
          }}
        >
          發布
        </button>
      </header>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 36px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* 圖片上傳與裁切工具 */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Crop size={14} /> 圖片與裁切預覽（選填）
            </span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-strong)',
                fontSize: 12,
                fontWeight: 600
              }}
            >
              <Upload size={13} />
              選擇本機圖片
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
          </div>

          <div
            style={{
              width: '100%',
              aspectRatio: activeRatio.css,
              maxHeight: 320,
              margin: '0 auto',
              borderRadius: 'var(--radius-card)',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-strong)',
              overflow: 'hidden',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <img
              ref={imgRef}
              src={sourceUrl}
              alt="裁切預覽"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${zoom}) translate(${offsetX * 0.35}%, ${offsetY * 0.35}%)`,
                transition: 'transform 80ms linear'
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                border: '1px dashed rgba(255,255,255,0.28)',
                pointerEvents: 'none'
              }}
            />
          </div>

          {/* 裁切比例與縮放控制 */}
          <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            {RATIOS.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`tag-chip ${ratioId === r.id ? 'active' : ''}`}
                onClick={() => setRatioId(r.id)}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
              縮放 ({zoom.toFixed(1)}x)
              <input
                type="range"
                min="1"
                max="2.4"
                step="0.1"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                style={{ accentColor: 'var(--accent-red)' }}
              />
            </label>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
              水平微調
              <input
                type="range"
                min="-50"
                max="50"
                step="2"
                value={offsetX}
                onChange={(e) => setOffsetX(parseInt(e.target.value, 10))}
                style={{ accentColor: 'var(--accent-red)' }}
              />
            </label>
          </div>
        </section>

        {/* 標題與內文（皆選填） */}
        <div className="field-group">
          <label className="field-label" htmlFor="up-title">標題（選填）</label>
          <input
            id="up-title"
            className="text-input"
            placeholder="為這件作品取個標題..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="up-desc">內文描述（選填）</label>
          <textarea
            id="up-desc"
            className="text-input"
            rows={3}
            placeholder="分享創作理念、筆刷工具或練習重點..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ resize: 'vertical' }}
          />
        </div>

        {/* #Hashtag 標籤 */}
        <div className="field-group">
          <label className="field-label" htmlFor="up-tag">#Hashtag 標籤（選填）</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              id="up-tag"
              className="text-input"
              placeholder="輸入標籤，例如：角色設計"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCustomTag();
                }
              }}
            />
            <button
              type="button"
              onClick={handleAddCustomTag}
              style={{
                padding: '0 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-strong)',
                fontSize: 13,
                fontWeight: 600,
                whiteSpace: 'nowrap'
              }}
            >
              加入
            </button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
            {Array.from(new Set([...SUGGESTED_TAGS, ...selectedTags])).map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`tag-chip ${active ? 'active' : ''}`}
                  style={{
                    background: active ? 'var(--accent-red-soft)' : 'var(--bg-card)',
                    borderColor: active ? 'var(--accent-red)' : 'var(--border-subtle)'
                  }}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* 選擇圖板 */}
        <div className="field-group">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="field-label">選擇圖板（選填）</span>
            <button
              type="button"
              onClick={() => setShowNewBoard((v) => !v)}
              style={{ fontSize: 12, color: 'var(--accent-red)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              <Plus size={13} /> 建立新圖板
            </button>
          </div>

          {showNewBoard && (
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <input
                className="text-input"
                placeholder="輸入新圖板名稱..."
                value={newBoardName}
                onChange={(e) => setNewBoardName(e.target.value)}
              />
              <button
                type="button"
                onClick={handleCreateBoardInline}
                style={{
                  padding: '0 14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--accent-red)',
                  color: '#FFFFFF',
                  fontSize: 13,
                  fontWeight: 600
                }}
              >
                建立
              </button>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
            <button
              type="button"
              className={`tag-chip ${selectedBoardId === '' ? 'active' : ''}`}
              onClick={() => setSelectedBoardId('')}
            >
              不指定圖板
            </button>
            {myBoards.map((b) => (
              <button
                key={b.id}
                type="button"
                className={`tag-chip ${selectedBoardId === b.id ? 'active' : ''}`}
                onClick={() => setSelectedBoardId(b.id)}
                style={{ gap: 4 }}
              >
                {selectedBoardId === b.id && <Check size={12} color="var(--accent-red)" />}
                {b.name}
              </button>
            ))}
          </div>
        </div>

        {/* 公開 / 私人切換（預設公開） */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 14px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {isPublic ? <Globe size={18} color="var(--accent-red)" /> : <Lock size={18} color="var(--text-secondary)" />}
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{isPublic ? '公開作品' : '私人作品'}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                {isPublic ? '所有使用者皆可在首頁與搜尋中瀏覽' : '僅自己可在個人圖庫查看'}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsPublic((v) => !v);
              showToast(!isPublic ? '已切換為公開' : '已切換為私人');
            }}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-pill)',
              background: isPublic ? 'var(--accent-red)' : 'var(--bg-card-hover)',
              color: isPublic ? '#FFFFFF' : 'var(--text-primary)',
              fontSize: 12,
              fontWeight: 600
            }}
          >
            {isPublic ? '公開' : '私人'}
          </button>
        </div>
      </div>
    </div>
  );
}
