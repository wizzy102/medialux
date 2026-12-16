/**
 * Quote form behaviour (Section 10): steps, inline validation with text errors, state kept
 * in sessionStorage, ?type= pre-selection, and analytics hooks (quote_start, quote_step_n,
 * quote_submit) sent as DOM events until an analytics tool is chosen.
 */
const KEY = 'mlx-quote';

type Msgs = Record<
  'required' | 'pick' | 'badEmail' | 'badPhone' | 'tooMany' | 'tooBig' | 'errorTag',
  string
>;

function track(name: string): void {
  document.dispatchEvent(new CustomEvent('mlx:track', { detail: { name } }));
}

export function initQuote(): void {
  const root = document.querySelector<HTMLElement>('[data-quote]');
  const form = root?.querySelector<HTMLFormElement>('form');
  if (!root || !form) return;
  const msgs = JSON.parse(root.dataset.msgs ?? '{}') as Msgs;
  const steps = Array.from(form.querySelectorAll<HTMLFieldSetElement>('[data-step]'));
  const back = form.querySelector<HTMLButtonElement>('[data-back]')!;
  const next = form.querySelector<HTMLButtonElement>('[data-next]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const thanks = root.querySelector<HTMLElement>('[data-thanks]')!;
  let current = 0;
  let started = false;

  // ---- Errors, in text, linked with aria-describedby ----
  const clearError = (el: HTMLElement) => {
    const host = el.closest('.field, fieldset, [data-group]') as HTMLElement | null;
    host?.querySelector('.field-error[data-js]')?.remove();
    for (const input of host?.querySelectorAll('input, select, textarea') ?? []) {
      input.removeAttribute('aria-invalid');
      const ids = (input.getAttribute('aria-describedby') ?? '')
        .split(' ')
        .filter((id) => !id.endsWith('-jserr'));
      if (ids.length) input.setAttribute('aria-describedby', ids.join(' '));
      else input.removeAttribute('aria-describedby');
    }
  };

  const showError = (host: HTMLElement, inputs: HTMLElement[], text: string) => {
    const id = `${(inputs[0] as HTMLInputElement).name}-jserr`;
    const p = document.createElement('p');
    p.className = 'field-error';
    p.id = id;
    p.dataset.js = '';
    const tag = document.createElement('span');
    tag.className = 'field-error-tag';
    tag.textContent = msgs.errorTag;
    p.append(tag, ' ', text);
    const anchor = host.querySelector('legend, label');
    if (host.matches('fieldset, [data-group]') && anchor) anchor.after(p);
    else inputs[0]!.after(p);
    for (const input of inputs) {
      input.setAttribute('aria-invalid', 'true');
      const ids = new Set(
        (input.getAttribute('aria-describedby') ?? '').split(' ').filter(Boolean),
      );
      ids.add(id);
      input.setAttribute('aria-describedby', [...ids].join(' '));
    }
  };

  const validateStep = (step: HTMLElement): boolean => {
    let firstBad: HTMLElement | null = null;
    const seenGroups = new Set<string>();
    for (const el of step.querySelectorAll<HTMLInputElement>('input, select, textarea')) {
      if (el.type === 'hidden') continue;
      clearError(el);
      let error = '';
      if (el.type === 'radio') {
        if (seenGroups.has(el.name)) continue;
        seenGroups.add(el.name);
        const group = Array.from(
          step.querySelectorAll<HTMLInputElement>(`input[name="${el.name}"]`),
        );
        if (el.required && !group.some((r) => r.checked)) {
          const host = el.closest<HTMLElement>('[data-group], fieldset')!;
          clearError(host);
          showError(host, group, msgs.pick);
          firstBad ??= group[0]!;
        }
        continue;
      }
      if (el.type === 'checkbox') continue;
      const value = el.value.trim();
      if (el.required && !value && el.type !== 'file') error = msgs.required;
      else if (el.type === 'file') {
        const files = Array.from(el.files ?? []);
        if (el.required && files.length === 0) error = msgs.required;
        else if (files.length > Number(el.dataset.maxFiles ?? 1)) error = msgs.tooMany;
        else if (files.some((f) => f.size > Number(el.dataset.maxSize ?? Infinity)))
          error = msgs.tooBig;
      } else if (value && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        error = msgs.badEmail;
      } else if (
        value &&
        el.type === 'tel' &&
        value.replace(/\D/g, '').replace(/^1/, '').length !== 10
      ) {
        error = msgs.badPhone;
      }
      if (error) {
        showError(el.closest<HTMLElement>('.field')!, [el], error);
        firstBad ??= el;
      }
    }
    firstBad?.focus();
    return !firstBad;
  };

  // ---- Steps ----
  const show = (i: number, focus = true) => {
    current = i;
    steps.forEach((s, k) => {
      if (k === i) s.dataset.current = '';
      else delete s.dataset.current;
    });
    back.hidden = i === 0;
    next.hidden = i === steps.length - 1;
    submit.hidden = i !== steps.length - 1;
    if (focus) steps[i]!.querySelector<HTMLElement>('legend [data-progress]')?.focus();
    track(`quote_step_${i + 1}`);
  };

  form.dataset.stepped = '';
  for (const p of form.querySelectorAll<HTMLElement>('[data-progress]')) p.tabIndex = -1;
  next.addEventListener('click', () => {
    if (validateStep(steps[current]!)) show(current + 1);
  });
  back.addEventListener('click', () => show(current - 1));

  // ---- Saved state (files cannot be restored by the browser) ----
  const save = () => {
    const data: Record<string, string[]> = {};
    for (const [k, v] of new FormData(form)) if (typeof v === 'string') (data[k] ??= []).push(v);
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ data, step: current }));
    } catch {
      /* storage full or blocked: nothing to do */
    }
  };
  const restore = (): number => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as {
        data: Record<string, string[]>;
        step: number;
      } | null;
      if (!saved) return 0;
      for (const [k, values] of Object.entries(saved.data)) {
        for (const el of form.querySelectorAll<HTMLInputElement>(`[name="${k}"]`)) {
          if (el.type === 'radio' || el.type === 'checkbox') el.checked = values.includes(el.value);
          else if (el.type !== 'file' && el.type !== 'hidden') el.value = values[0] ?? '';
        }
      }
      // Files are lost on reload, so never resume past the step that needs them.
      return Math.min(saved.step, 1);
    } catch {
      return 0;
    }
  };

  const startStep = restore();
  const preset = new URL(location.href).searchParams.get('type');
  const presetInput = preset
    ? form.querySelector<HTMLInputElement>(`input[name="signType"][value="${CSS.escape(preset)}"]`)
    : null;
  if (presetInput) presetInput.checked = true;
  const also = new URL(location.href).searchParams.get('also');
  const alsoInput = also
    ? form.querySelector<HTMLInputElement>(`input[name="also"][value="${CSS.escape(also)}"]`)
    : null;
  if (alsoInput) alsoInput.checked = true;
  show(startStep, false);

  form.addEventListener('input', (e) => {
    if (!started) {
      started = true;
      track('quote_start');
    }
    clearError(e.target as HTMLElement);
    save();
  });
  form.addEventListener('change', save);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateStep(steps[current]!)) return;
    track('quote_submit');
    // Presentation build: no backend yet, so show the thank-you state without sending.
    if (root.dataset.demo !== undefined) {
      sessionStorage.removeItem(KEY);
      form.hidden = true;
      thanks.hidden = false;
      thanks.focus();
      return;
    }
    form.submit();
  });
}
