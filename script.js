//Button zuweisung per Klick auf das Produkt//
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('btn-browse-collection');
  btn.addEventListener('click', () => {
    document.getElementById('product-1').scrollIntoView({
      behavior: 'smooth',
    });
  });
});

  

  //Button zuweisung per Klick auf das Produkt//
  document.addEventListener('DOMContentLoaded', () => {
    const t = document.getElementById('t-browse-JACKE');
    t.addEventListener('click', () => {
      document.getElementById('t-browse-jacke-section').scrollIntoView({
        behavior: 'smooth',
      });
    });

  });



