const leftSidebarButton = document.getElementById('left-sidebar-button');
const leftSidebar = document.querySelector('.left-sidebar');

leftSidebarButton.addEventListener('click', () => {
  const isOpen = leftSidebar.dataset.state === 'open'

  leftSidebar.dataset.state = isOpen ? 'closed' : 'open';
})

const panels = document.querySelectorAll('.right-sidebar > .panel');
const rightSidebarControls = ['ai-chat', 'history', 'questions'];
rightSidebarControls.forEach((control) => {
  const el = document.getElementById(control);
  el.addEventListener('click', () => {
    const [block] = document.getElementsByClassName(control);
    const isOpen = block.dataset.state === 'open';

    panels.forEach((panel) => { panel.dataset.state = 'closed'; panel.dataset.maximized = 'false'; });
    block.dataset.state = isOpen ? 'closed' : 'open';
  })
})

const content = document.querySelector('.content');
const article = document.createElement('article');
articleStructure.forEach(({ tag, text }) => {
  const el = document.createElement(tag);
  el.textContent = text;
  article.appendChild(el);
});
content.appendChild(article);

document.querySelectorAll('.toggle-maximize-button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const panel = btn.closest('.panel');
    const isMaximized = panel.dataset.maximized === 'true';
    panel.dataset.maximized = isMaximized ? 'false' : 'true';
  });
});
