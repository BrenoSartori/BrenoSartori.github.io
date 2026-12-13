// Carregado no <head> para aplicar o tema antes de a página aparecer.
// Fica em arquivo separado porque a CSP bloqueia scripts embutidos.
(() => {
  const raiz = document.documentElement;
  const sistema = matchMedia('(prefers-color-scheme: dark)');
  const salvo = () => { try { return localStorage.getItem('tema'); } catch { return null; } };

  const aplicar = (tema) => {
    raiz.dataset.tema = tema;
    document.querySelector('.botao-tema')?.setAttribute('aria-pressed', String(tema === 'escuro'));
  };
  const atual = () => salvo() ?? (sistema.matches ? 'escuro' : 'claro');

  aplicar(atual());
  sistema.addEventListener('change', () => aplicar(atual()));
  document.addEventListener('DOMContentLoaded', () => aplicar(atual()));
  // O "voltar" do navegador pode restaurar a página com o tema antigo.
  window.addEventListener('pageshow', () => aplicar(atual()));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.botao-tema')) return;
    const novo = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
    try { localStorage.setItem('tema', novo); } catch {}
    aplicar(novo);
  });
})();
