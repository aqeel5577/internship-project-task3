function BackToTop() {

  function goTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <button
      className="top-btn"
      onClick={goTop}
    >
      ↑
    </button>
  );
}

export default BackToTop;