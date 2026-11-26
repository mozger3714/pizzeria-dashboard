import $ from 'jquery';
import { useEffect, useState } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible($(window).scrollTop() > 300);
    $(window).on('scroll', onScroll);
    return () => {
      $(window).off('scroll', onScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      onClick={() => $('html, body').animate({ scrollTop: 0 }, 600)}
      style={{ position: 'fixed', right: 30, bottom: 90, background: '#d32f2f', color: '#fff', width: 50, height: 50, borderRadius: 25, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 2000, fontSize: 24 }}
    >
      ↑
    </div>
  );
}
