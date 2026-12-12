import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { AboutKvSection } from '../About/AboutKvSection';
import type { SubMenuPageProps } from '../About/BrandStoryPage';
import './InquiryPage.css';

type InquiryErrorField = 'name' | 'phone' | 'email' | 'message';
type InquiryErrors = Partial<Record<InquiryErrorField, string>>;

export function InquiryPage(_props: SubMenuPageProps) {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formErrors, setFormErrors] = useState<InquiryErrors>({});

  const clearFieldError = (field: InquiryErrorField) => {
    setFormErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleMessageChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const el = event.currentTarget;
    setMessage(el.value);
    clearFieldError('message');
    const minHeight = parseFloat(getComputedStyle(el).minHeight) || 185;
    el.style.height = `${minHeight}px`;
    el.style.height = `${Math.max(minHeight, el.scrollHeight)}px`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: InquiryErrors = {};

    if (!name.trim()) {
      nextErrors.name = '이름을 입력해주세요.';
    }
    if (!/^\d{9,11}$/.test(phone.trim())) {
      nextErrors.phone = '-를 제외한 올바른 전화번호를 입력해주세요.';
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      nextErrors.email = '올바른 이메일 주소를 입력해주세요.';
    }
    if (!message.trim()) {
      nextErrors.message = '문의 내용을 입력해주세요.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);

      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else if (nextErrors.phone) {
        phoneInputRef.current?.focus();
      } else if (nextErrors.email) {
        emailInputRef.current?.focus();
      } else {
        messageRef.current?.focus();
      }
      return;
    }

    setFormErrors({});
    window.alert('문의가 접수되었습니다. 빠른 시일 내에 답변드리겠습니다.');
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    if (messageRef.current) {
      const minHeight =
        parseFloat(getComputedStyle(messageRef.current).minHeight) || 185;
      messageRef.current.style.height = `${minHeight}px`;
    }
  };

  return (
    <main className="inquiry-page">
      <AboutKvSection
        title="INQUIRY"
        imageSrc="/images/info-kv.jpg"
        imageAlt="TEMENOS Inquiry 키비주얼"
        scrollShrink={false}
      />

      <section className="inquiry-section" aria-label="1:1 문의 안내">
        <div className="inquiry-contact">
          <h2 className="inquiry-contact__title aboreto-regular">
            Inquire about
            <br />
            your house
          </h2>

          <div className="inquiry-contact__list">
            <div className="inquiry-contact__group">
              <span className="inquiry-contact__label">Email:</span>
              <a
                href="mailto:temenos0os@tmenos.com"
                className="inquiry-contact__value"
              >
                temenos0os@tmenos.com
              </a>
            </div>

            <div className="inquiry-contact__group">
              <span className="inquiry-contact__label">Call :</span>
              <a href="tel:+82021234567" className="inquiry-contact__value">
                +82 02-123-4567
              </a>
            </div>
          </div>

          <div className="inquiry-contact__sns">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inquiry-contact__sns-link"
            >
              <img
                src="/icons/insta-icon.svg"
                alt=""
                aria-hidden="true"
                width={15}
                height={15}
                className="inquiry-contact__sns-icon"
              />
            </a>
            <a
              href="https://pf.kakao.com"
              target="_blank"
              rel="noreferrer"
              aria-label="KakaoTalk"
              className="inquiry-contact__sns-link"
            >
              <img
                src="/icons/kakao-icon.svg"
                alt=""
                aria-hidden="true"
                width={15}
                height={15}
                className="inquiry-contact__sns-icon"
              />
            </a>
          </div>
        </div>

        <form className="inquiry-form" noValidate onSubmit={handleSubmit}>
          <div className="inquiry-form__row">
            <div className="inquiry-form__field">
              <label htmlFor="inquiry-name" className="inquiry-form__label">
                Your Name
              </label>
              <input
                ref={nameInputRef}
                id="inquiry-name"
                type="text"
                className={`inquiry-form__input ${
                  formErrors.name ? 'inquiry-form__input--error' : ''
                }`}
                placeholder="이름을 입력해주세요."
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearFieldError('name');
                }}
                aria-invalid={Boolean(formErrors.name)}
              />
              {formErrors.name && (
                <p className="inquiry-form__error" role="alert">
                  {formErrors.name}
                </p>
              )}
            </div>

            <div className="inquiry-form__field">
              <label htmlFor="inquiry-phone" className="inquiry-form__label">
                Phone number
              </label>
              <input
                ref={phoneInputRef}
                id="inquiry-phone"
                type="tel"
                inputMode="numeric"
                maxLength={11}
                className={`inquiry-form__input ${
                  formErrors.phone ? 'inquiry-form__input--error' : ''
                }`}
                placeholder="-를 빼고 입력해주세요."
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, '').slice(0, 11));
                  clearFieldError('phone');
                }}
                aria-invalid={Boolean(formErrors.phone)}
              />
              {formErrors.phone && (
                <p className="inquiry-form__error" role="alert">
                  {formErrors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="inquiry-form__field">
            <label htmlFor="inquiry-email" className="inquiry-form__label">
              Email address
            </label>
            <input
              ref={emailInputRef}
              id="inquiry-email"
              type="email"
              className={`inquiry-form__input ${
                formErrors.email ? 'inquiry-form__input--error' : ''
              }`}
              placeholder="이메일을 입력해주세요."
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError('email');
              }}
              aria-invalid={Boolean(formErrors.email)}
            />
            {formErrors.email && (
              <p className="inquiry-form__error" role="alert">
                {formErrors.email}
              </p>
            )}
          </div>

          <div className="inquiry-form__field">
            <label htmlFor="inquiry-message" className="inquiry-form__label">
              Message
            </label>
            <textarea
              id="inquiry-message"
              ref={messageRef}
              className={`inquiry-form__textarea ${
                formErrors.message ? 'inquiry-form__input--error' : ''
              }`}
              placeholder="문의 내용을 입력해주세요."
              value={message}
              onChange={handleMessageChange}
              aria-invalid={Boolean(formErrors.message)}
            />
            {formErrors.message && (
              <p className="inquiry-form__error" role="alert">
                {formErrors.message}
              </p>
            )}
          </div>

          <button type="submit" className="inquiry-form__submit">
            문의 보내기
          </button>
        </form>
      </section>
    </main>
  );
}
