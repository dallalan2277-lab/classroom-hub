// 소리 실험실의 바깥 화면: 목차의 단계 목록, 위쪽 화면 바꾸기, 짧은 알림, 불러오는 동안의 안내, 교사 도구 자리.

import { LESSONS, STEPS, getStep } from './curriculum.js';

export function createShell({ teacher, submit, leap }) {
  const host = document.getElementById('learn'), list = document.getElementById('toc-steps'), links = document.querySelectorAll('.mode-switch a, [data-mode-link]');
  host.innerHTML = '<div class="learn-tools" hidden></div><div class="learn-wait" role="status" hidden><p></p><button type="button">다시 열기</button></div>';
  const [tools, wait] = host.children, toast = document.createElement('p');
  toast.className = 'learn-toast'; toast.setAttribute('role', 'status'); toast.hidden = true; document.body.append(toast);
  tools.hidden = !teacher;
  let away = 0;
  // 어느 단계에서나 지금까지 한 것을 보낼 수 있다(종이 치면 바로 낼 수 있게).
  const send = document.createElement('button'), sent = document.createElement('p');
  send.type = 'button'; send.className = 'toc-send'; send.textContent = '지금까지 한 것 보내기'; send.onclick = () => submit();
  sent.className = 'toc-sent'; sent.setAttribute('role', 'status'); list.after(send, sent);

  const rows = STEPS.map(step => {
    if (step.no === 1) { const head = document.createElement('li'); head.className = 'toc-lesson'; head.textContent = `${step.lesson}차시 · ${LESSONS[step.lesson]}`; list.append(head); }
    const row = document.createElement('li'), link = document.createElement('a'), number = document.createElement('span'), name = document.createElement('span'), mark = document.createElement('small');
    number.className = 'toc-no'; number.textContent = step.no; name.textContent = step.title; mark.className = 'toc-mark';
    if (step.lesson > 1) number.setAttribute('aria-label', `${step.lesson}차시 ${step.no}`);
    link.href = '#/ko/learn/' + step.id; link.append(number, name, mark); row.append(link); list.append(row);
    // 아직 열리지 않은 단계는 목차를 닫고 넘어갈지 묻는다(반이 다 같이 다음 단계로 갈 때 뒤처진 학생이 따라올 수 있게).
    link.addEventListener('click', event => {
      if (!('locked' in link.dataset)) return;
      event.preventDefault(); event.stopPropagation();
      const box = link.closest('dialog');
      if (!box?.open) return leap(step.id);
      box.addEventListener('close', () => leap(step.id), { once: true }); box.close();
    });
    return { step, link, mark };
  });

  return {
    tools,
    // 목차: 지금 단계, 끝낸 단계, 다 하지 않고 넘어간 단계, 아직 열리지 않은 단계
    contents(now, view) {
      const { open, total } = view.tally, lesson = getStep(now ?? view.save.at)?.lesson ?? 1;
      send.textContent = lesson > 1 ? '2차시까지 한 것 보내기' : '지금까지 한 것 보내기';
      sent.textContent = view.sending?.text ?? (lesson > 1 ? '만들고 있는 음악과 1차시에 한 것을 함께 보내요.' : open ? `${total}문항 가운데 ${total - open}문항을 했어요.` : '모든 문항을 했어요.');
      for (const { step, link, mark } of rows) {
        const open = view.canEnter(step.id);
        if (step.id === now) link.setAttribute('aria-current', 'step'); else link.removeAttribute('aria-current');
        if (open) delete link.dataset.locked; else link.dataset.locked = '';
        mark.textContent = view.save.done[step.id] ? '끝냄' : view.save.skipped[step.id] ? '덜 했음' : open ? '' : '앞 단계가 남았어요';
      }
    },
    mode(learning) {
      host.hidden = !learning;
      for (const link of links) {
        const here = link.hash.startsWith('#/ko/learn') === learning;
        if (here) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
      }
      document.title = (learning ? '소리 실험실' : '자유 연주 공간') + ' · 신디사이저 교실';
    },
    wait(text, retry) {
      wait.hidden = !text; wait.firstChild.textContent = text; wait.lastChild.hidden = !retry; wait.lastChild.onclick = retry ?? null;
    },
    toast(text) { clearTimeout(away); toast.textContent = text; toast.hidden = false; away = setTimeout(() => { toast.hidden = true; }, 4500); }
  };
}
