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
  const textareaRef = useRef(null);
  const placeholder = useMemo(() => PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)], []);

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
        placeholder={placeholder}
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={2}
        disabled={saving}
      />
      <div className="kudo-input-footer">
        <span className="kudo-input-hint">
          {saving ? 'Saving this moment...' : 'Cmd+Enter to save'}
        </span>
        <button
          className="kudo-submit-btn"
          onClick={handleSubmit}
          disabled={!text.trim() || saving}
        >
          {saving ? 'Saving this...' : 'Keep this'}
        </button>
      </div>
    </div>
  );
}
