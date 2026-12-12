// flip through a book: swipe, use the arrow keys, or click the right / left half of the page.
{
  const book = document.querySelector('.flip');
  const count = document.querySelector('.flip-count');
  const pages = book.children.length;

  const current = () => Math.round(book.scrollLeft / book.clientWidth);
  const go = (n) => {
    n = Math.max(0, Math.min(pages - 1, n));
    book.scrollTo({ left: n * book.clientWidth, behavior: 'smooth' });
  };
  const update = () => { count.textContent = (current() + 1) + ' / ' + pages; };

  book.addEventListener('click', (e) => {
    const box = book.getBoundingClientRect();
    go(current() + (e.clientX - box.left < box.width / 2 ? -1 : 1));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(current() + 1);
    if (e.key === 'ArrowLeft') go(current() - 1);
  });
  book.addEventListener('scroll', update, { passive: true });
  update();
}
