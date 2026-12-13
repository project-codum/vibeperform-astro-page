import { installAnimatedDisclosures } from './animatedDisclosures';
import { websiteInquiryContent } from '../data/websiteInquiryContent';

const root = document.querySelector<HTMLElement>('[data-website-service]');
if (root) {
  installAnimatedDisclosures(root);
  const locale = root.dataset.locale === 'en' ? 'en' : 'de';
  const c = websiteInquiryContent[locale];
  const form = root.querySelector<HTMLFormElement>('#inquiry-form')!;
  const question = root.querySelector<HTMLElement>('#question')!;
  const error = root.querySelector<HTMLElement>('#form-error')!;
  const back = root.querySelector<HTMLButtonElement>('#back')!;
  const next = root.querySelector<HTMLButtonElement>('#next')!;
  const actions = root.querySelector<HTMLElement>('.form-actions')!;
  const heading = () => question.querySelector<HTMLElement>('#question-title');
  const arrow = next.querySelector('svg')!;
  function setNextLabel(label: string) {
    next.replaceChildren(label + ' ', arrow);
  }
  function showStep(index: number | 'success') {
    const template = root!.querySelector<HTMLTemplateElement>(
      '[data-inquiry-step="' + index + '"]',
    )!;
    question.replaceChildren(template.content.cloneNode(true));
    question.querySelector('h3')!.id = 'question-title';
  }
  let step = 0,
    editing = false,
    other = '',
    email = '',
    message = '',
    busy = false;
  let pendingId = '',
    pendingPayload = '';
  const finalStep = c.steps.length - 1;
  const endpoint = root.dataset.inquiryEndpoint ?? '';
  const ids = {
    project: ['new', 'improve', 'unsure'],
    business: ['property-maintenance', 'joinery', 'carpentry', 'construction', 'other'],
    priority: ['services', 'portfolio', 'enquiries', 'hiring', 'appearance', 'unsure'],
  };
  const values = ['', '', '', ''];
  function focusQuestion() {
    heading()?.focus({ preventScroll: true });
    const y = question.getBoundingClientRect().top;
    if (y < 0 || y > window.innerHeight - 100)
      question.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  function save() {
    if (step === 1)
      other = question.querySelector<HTMLInputElement>('#other')?.value.trim() ?? other;
    if (step === 3) values[3] = question.querySelector<HTMLInputElement>('#website')!.value.trim();
    if (step === finalStep) {
      message = question.querySelector<HTMLTextAreaElement>('#note')!.value.trim();
      email = question.querySelector<HTMLInputElement>('#email')!.value.trim();
    }
  }
  const valueText = (i: number) =>
    i === 1 && values[1] === c.steps[1].options[4] && other
      ? `${values[1]} · ${other}`
      : values[i] || c.none;
  function render(focus = false) {
    error.hidden = true;
    actions.hidden = false;
    root!.querySelector('#step-count')!.textContent =
      step === finalStep ? c.contactLabel : `${c.questionLabel} ${step + 1} / ${finalStep}`;
    root!.querySelector<HTMLElement>('#progress-bar')!.style.width =
      `${((step + 1) / c.steps.length) * 100}%`;
    showStep(step);
    if (step === 1) {
      question.querySelector<HTMLInputElement>('#other')!.value = other;
      question.querySelector<HTMLElement>('#other-wrap')!.hidden =
        values[1] !== c.steps[1].options[4];
    }
    if (step === 3) question.querySelector<HTMLInputElement>('#website')!.value = values[3];
    if (step === finalStep) {
      question.querySelector<HTMLTextAreaElement>('#note')!.value = message;
      question.querySelector<HTMLInputElement>('#email')!.value = email;
      question.querySelectorAll<HTMLElement>('[data-answer]').forEach((answer, i) => {
        answer.textContent = valueText(i);
      });
    }
    back.hidden = step === 0;
    setNextLabel(step === finalStep ? c.submit : editing ? c.apply : step === 3 ? c.skip : c.next);
    question.querySelectorAll<HTMLInputElement>('[name="answer"]').forEach((radio) => {
      radio.checked = radio.value === values[step];
      radio.addEventListener('change', () => {
        values[step] = radio.value;
        if (step === 1)
          question.querySelector<HTMLElement>('#other-wrap')!.hidden =
            radio.value !== c.steps[1].options[4];
        error.hidden = true;
      });
    });
    question.querySelectorAll<HTMLElement>('[data-edit]').forEach((button) =>
      button.addEventListener('click', () => {
        save();
        step = Number(button.dataset.edit);
        editing = true;
        render(true);
      }),
    );
    if (focus) focusQuestion();
  }
  function invalid(message: string, target?: HTMLElement | null) {
    error.textContent = message;
    error.hidden = false;
    target?.setAttribute('aria-invalid', 'true');
    target?.setAttribute('aria-describedby', 'form-error');
    target?.focus();
  }
  async function submitInquiry() {
    if (busy) return;
    if (!endpoint) {
      invalid(c.unavailableError);
      return;
    }
    const payload = {
      locale,
      projectType: ids.project[c.steps[0].options.findIndex((option) => option === values[0])],
      businessType: ids.business[c.steps[1].options.findIndex((option) => option === values[1])],
      otherTrade: values[1] === c.steps[1].options[4] ? other : '',
      priority: ids.priority[c.steps[2].options.findIndex((option) => option === values[2])],
      website: values[3],
      message,
      email,
      companyWebsite: question.querySelector<HTMLInputElement>('#company-website')!.value,
    };
    const serialized = JSON.stringify(payload);
    // Reuse the same id after a timeout so a retry cannot create a second enquiry.
    if (pendingPayload !== serialized || !pendingId) {
      pendingId = crypto.randomUUID();
      pendingPayload = serialized;
    }
    busy = true;
    error.hidden = true;
    form.setAttribute('aria-busy', 'true');
    const controls = [
      ...form.querySelectorAll<HTMLInputElement | HTMLButtonElement | HTMLTextAreaElement>(
        'input,button,textarea',
      ),
    ];
    controls.forEach((control) => (control.disabled = true));
    next.textContent = c.sending;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        body: JSON.stringify({ ...payload, requestId: pendingId }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (response.status === 429) throw new Error('Rate limited');
      if (!response.ok || result.status !== 'accepted' || result.requestId !== pendingId)
        throw new Error('Unconfirmed request');
      showStep('success');
      question.querySelector('[data-reference]')!.textContent = pendingId;
      actions.hidden = true;
      question.querySelector('#new-inquiry')!.addEventListener('click', () => {
        step = 0;
        editing = false;
        other = '';
        email = '';
        message = '';
        values.fill('');
        pendingId = '';
        pendingPayload = '';
        render(true);
      });
      focusQuestion();
    } catch (e) {
      invalid(
        e instanceof Error && e.name === 'AbortError'
          ? c.timeoutError
          : e instanceof Error && e.message === 'Rate limited'
            ? c.rateError
            : c.retryError,
      );
      error.setAttribute('tabindex', '-1');
      error.focus();
    } finally {
      clearTimeout(timeout);
      busy = false;
      form.removeAttribute('aria-busy');
      controls.forEach((control) => (control.disabled = false));
      setNextLabel(c.submit);
    }
  }
  form.addEventListener('input', (event) => {
    error.hidden = true;
    if (event.target instanceof HTMLElement) {
      event.target.removeAttribute('aria-invalid');
      event.target.removeAttribute('aria-describedby');
    }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (busy) return;
    save();
    if ('options' in c.steps[step] && !values[step])
      return invalid(c.selectError, question.querySelector('input'));
    if (step === 3 && values[3]) {
      try {
        const url = new URL(/^[a-z]+:\/\//i.test(values[3]) ? values[3] : 'https://' + values[3]);
        if (
          !['http:', 'https:'].includes(url.protocol) ||
          !url.hostname.includes('.') ||
          /\s/.test(values[3])
        )
          throw Error();
      } catch {
        return invalid(c.urlError, question.querySelector<HTMLInputElement>('#website'));
      }
    }
    if (step === finalStep) {
      const input = question.querySelector<HTMLInputElement>('#email')!;
      if (message.length > 1000)
        return invalid(c.messageError, question.querySelector<HTMLTextAreaElement>('#note'));
      if (!email || !input.validity.valid || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email))
        return invalid(c.emailError, input);
      void submitInquiry();
      return;
    }
    if (editing) {
      step = finalStep;
      editing = false;
    } else step++;
    render(true);
  });
  back.addEventListener('click', () => {
    if (busy) return;
    save();
    if (editing) {
      step = finalStep;
      editing = false;
    } else step--;
    render(true);
  });
  render();
}
