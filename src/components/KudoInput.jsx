import { useState, useRef, useEffect } from 'react';

export default function KudoInput({ onSubmit, saving }) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = el.scrollHeight + 'px';
    }
  }, [text]);

  async function handleSubmit() {
    if (!text.trim() || saving) return;
    await onSubmit(text);
    setText('');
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
        placeholder="What did you crush today?"
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={2}
        disabled={saving}
      />
      <div className="kudo-input-footer">
        <span className="kudo-input-hint">
          {saving ? 'Processing your win...' : 'Cmd+Enter to save'}
        </span>
        <button
          className="kudo-submit-btn"
          onClick={handleSubmit}
          disabled={!text.trim() || saving}
        >
          {saving ? 'Saving...' : 'Save win'}
        </button>
      </div>
    </div>
  );
}
