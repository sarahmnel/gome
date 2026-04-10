import { useState, useRef, useEffect, useMemo } from 'react';

const PLACEHOLDERS = [
  'What moment do you want to bottle up?',
  'Drop a win, a laugh, a moment — anything good.',
  'Future you will want to remember this.',
  'What don\'t you want to forget?',
  'Okay but what went weirdly well today?',
  'Anything make you laugh today? Write it down.',
  'Quick — best thing that happened. Go.',
  'Someone said something great. What was it?',
  'Capture it before you forget.',
  'What\'s the thing you keep replaying in your head?',
  'You did something today. Don\'t let it slide.',
  'Write it down or it didn\'t happen.',
  'Nobody\'s gonna remember this for you.',
  'That thing you just did? Yeah. Log it.',
  'Be your own hype woman for 30 seconds.',
];

export default function KudoInput({ onSubmit, saving }) {
  const [text, setText] = useState('');
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const placeholder = useMemo(() => PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)], []);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = el.scrollHeight + 'px';
    }
  }, [text]);

  function handlePhotoSelect(e) {
    const file = e.target.files[0];
    if (!file) return;
    setPhoto(file);
    const reader = new FileReader();
    reader.onload = (ev) => setPhotoPreview(ev.target.result);
    reader.readAsDataURL(file);
  }

  function removePhoto() {
    setPhoto(null);
    setPhotoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  async function handleSubmit() {
    if (!text.trim() || saving) return;
    await onSubmit(text, photo);
    setText('');
    removePhoto();
  }

  function handleKeyDown(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  }

  return (
    <div className="kudo-input-wrap">
      <textarea
        ref={textareaRef}
        className="kudo-input"
        placeholder={placeholder}
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={2}
        disabled={saving}
      />

      {photoPreview && (
        <div className="photo-preview">
          <img src={photoPreview} alt="Preview" className="photo-preview-img" />
          <button className="photo-remove" onClick={removePhoto}>remove</button>
        </div>
      )}

      <div className="kudo-input-footer">
        <div className="kudo-input-left">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handlePhotoSelect}
            className="photo-file-input"
          />
          <button
            className="photo-add-btn"
            onClick={() => fileInputRef.current?.click()}
            disabled={saving}
            title="Add photo"
          >
            +
          </button>
          <span className="kudo-input-hint">
            {saving ? 'Saving this moment...' : 'Cmd+Enter to save'}
          </span>
        </div>
        <button
          className="kudo-submit-btn"
          onClick={handleSubmit}
          disabled={!text.trim() || saving}
        >
          {saving ? 'Saving...' : 'Keep this'}
        </button>
      </div>
    </div>
  );
}
