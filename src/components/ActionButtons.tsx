import type React from "react";
import { redirects } from "../data/config";
import { PlatformIcon, TelegramIcon, BotIcon } from "./Icons";

export interface ActionButtonsProps {
  onWhatsAppClick?: () => void;
  onCtaClick?: () => void;
  onTelegramClick?: () => void;
  onBotClick?: () => void;
  whatsAppUrl?: string;
  telegramUrl?: string;
  botUrl?: string;
  heroBtnRef?: React.Ref<HTMLAnchorElement>;
  title?: string;
  subtext?: string;
}

export function ActionButtons({
  onWhatsAppClick,
  onCtaClick,
  onTelegramClick,
  onBotClick,
  whatsAppUrl = redirects.whatsapp,
  telegramUrl = redirects.telegram,
  botUrl = redirects.bot,
  heroBtnRef,
  title = "Entrar no Grupo VIP no WhatsApp",
  subtext = "100% Grátis · Saia quando quiser",
}: ActionButtonsProps = {}) {
  const handleWhatsApp = () => {
    onWhatsAppClick?.();
    onCtaClick?.();
  };

  return (
    <section className="action-buttons-section" aria-label="Ações e canais Turbo Ofertas">
      {/* Botão Principal de Conversão WhatsApp */}
      <a
        ref={heroBtnRef}
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="main-cta-btn primary-whatsapp-btn"
        onClick={handleWhatsApp}
        id="btn-main-whatsapp"
      >
        <span className="main-cta-btn__icon" aria-hidden="true">
          <PlatformIcon platform="whatsapp" />
        </span>
        <span className="main-cta-btn__text">
          <strong className="main-cta-btn__title">{title}</strong>
          <small className="main-cta-btn__subtext">{subtext}</small>
        </span>
      </a>

      {/* Linha de Ações Secundárias: Telegram e comparador */}
      <div className="contact-actions-row" aria-label="Canais secundários e busca">
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-action-btn secondary-action-btn--telegram"
          onClick={onTelegramClick}
          id="btn-secondary-telegram"
        >
          <TelegramIcon size={20} />
          <span className="secondary-action-btn__label">Canal no Telegram</span>
        </a>

        <a
          href={botUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-action-btn secondary-action-btn--bot"
          onClick={onBotClick}
          id="btn-secondary-bot"
        >
          <BotIcon size={20} />
          <span className="secondary-action-btn__label">
            Comparar preço de outro produto
          </span>
        </a>
      </div>
    </section>
  );
}
