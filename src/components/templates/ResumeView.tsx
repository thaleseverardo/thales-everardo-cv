import React, { useState, useEffect } from 'react';
import {
  Printer,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  Download,
  Share2,
  Linkedin,
  Github,
  MessageCircle,
  Link as LinkIcon,
  ExternalLink,
  Globe,
  ChevronDown,
  Lock,
  Unlock,
  LogIn,
  FileText,
  FileCode,
  FileCheck,
  Shield,
} from 'lucide-react';
import { CURRICULUM_NODES, PROFILE_DATA } from '../../data/curriculumData';
import { AppLanguage, AppTheme, ArchitectureNode } from '../../types';
import { t, getNodeContent } from '../../i18n/translations';
import { useAuth } from '../../hooks/useAuth';
import { logAnalyticsEvent } from '../../services/firebaseAuth';
import { getTrackingUrl } from '../../utils/trackingLinks';
import {
  getProfileTitle,
  getProfileLocation,
  getProfileSummary,
  generateMarkdownResume,
} from '../../utils/resumeGenerator';
import {
  generateVectorResumePdf,
  downloadResumePdf,
  getProfessionalNodes,
  getSkillsList,
  getDegreesList,
  getCertificationsList,
  getLanguagesLineText,
  buildPdfResumePayload,
} from '../../utils/pdfResumeGenerator';



interface ResumeViewProps {
  language: AppLanguage;
  theme: AppTheme;
  onOpenContact?: () => void;
  onOpenPrivacy?: () => void;
}

export const ResumeView: React.FC<ResumeViewProps> = ({
  language,
  theme,
  onOpenContact,
  onOpenPrivacy,
}) => {
  const { isAuthenticated, contact, signInWithGoogle } = useAuth();
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [emailCopiedFeedback, setEmailCopiedFeedback] = useState(false);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const email = contact?.email || '';
  const phone = contact?.phone || '';

  useEffect(() => {
    logAnalyticsEvent('cv_view', { language });
  }, [language]);

  const renderRichText = (text: string = ''): React.ReactNode => {
    if (!text) return null;
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-zinc-900 dark:text-zinc-100 print:text-black">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const handlePrint = () => {
    window.print();
  };



  const handleGeneratePdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    logAnalyticsEvent('cv_download', { extension: 'pdf', language, source: 'cv_card' });

    try {
      await downloadResumePdf(language, contact);
    } catch (err) {
      console.error('Falha ao gerar arquivo PDF vetorial:', err);
    } finally {
      setIsGeneratingPdf(false);
      setShowDownloadMenu(false);
    }
  };

  const getShareUrl = () => {
    if (typeof window !== 'undefined') {
      const base = import.meta.env.BASE_URL.replace(/\/$/, '');
      return `${window.location.origin}${base}/?lang=${language.toLowerCase()}`;
    }
    return '';
  };

  const downloadStaticFile = (extension: 'txt' | 'md') => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    const filename = `Thales_Everardo_CV_${language}.${extension}`;
    const fileUrl = `${base}/resumes/${filename}`;

    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    logAnalyticsEvent('cv_download', { extension, language });

    setShowDownloadMenu(false);
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(generateMarkdownResume(language, isAuthenticated, email, phone));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignora falha de permissão sem gerar falso positivo
    }
  };

  const handleCopyPdfLink = async () => {
    const shareUrl = getShareUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => {
        setCopiedLink(false);
        setShowShareMenu(false);
      }, 1800);
    } catch {
      setShowShareMenu(false);
    }
  };

  const handleShareWhatsApp = () => {
    const shareUrl = getShareUrl();
    const msg = `${t(language, 'resume.shareWhatsAppMsg')}${shareUrl}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    setShowShareMenu(false);
  };

  const handleShareLinkedIn = () => {
    const shareUrl = getShareUrl();
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setShowShareMenu(false);
  };

  const handleShareEmail = async () => {
    const shareUrl = getShareUrl();
    const subject = t(language, 'resume.shareEmailSubject');
    const body = t(language, 'resume.shareEmailBody').replace('{url}', shareUrl);

    const mailtoUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    try {
      await navigator.clipboard.writeText(shareUrl);
      setEmailCopiedFeedback(true);
      setTimeout(() => {
        setEmailCopiedFeedback(false);
        setShowShareMenu(false);
      }, 1800);
    } catch {
      setShowShareMenu(false);
    }
  };

  const handleNativeShare = async () => {
    const shareUrl = getShareUrl();
    const title = `Thales Everardo - CV (${language})`;
    const text = `${PROFILE_DATA.name} - ${getProfileTitle(language)}`;

    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title, text, url: shareUrl });
        setShowShareMenu(false);
      }
    } catch { }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-6 pt-3 pb-20 sm:py-8 flex-1 animate-in fade-in duration-200 print:p-0 print:m-0 print:max-w-none print:w-full print:block">
      {/* 1. BARRA SUPERIOR DE AÇÕES EXECUTIVAS */}
      <div className="mb-6 flex items-center justify-end gap-2 print:hidden select-none">
        {/* GRUPO DE UTILITÁRIOS: COPIAR MARKDOWN + IMPRIMIR + COMPARTILHAR */}
        <div
          className={`flex items-center h-9 rounded-xl border overflow-hidden divide-x ${theme === 'dark'
              ? 'bg-zinc-950 border-zinc-800 divide-zinc-800 text-zinc-300'
              : 'bg-white border-zinc-200 divide-zinc-200 text-zinc-700 shadow-2xs'
            }`}
        >
          {/* COPIAR MARKDOWN */}
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="h-full px-2.5 sm:px-3 flex items-center gap-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer text-xs font-mono"
            title={copied ? t(language, 'resume.copied') : t(language, 'resume.copy')}
            aria-label={t(language, 'resume.copy')}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 opacity-70" />}
            <span className="hidden sm:inline font-medium">
              {copied ? t(language, 'resume.copied') : 'Markdown'}
            </span>
          </button>

          {/* IMPRIMIR (EXCLUSIVO PARA DESKTOP) */}
          <button
            type="button"
            onClick={handlePrint}
            className="hidden sm:flex h-full px-2.5 sm:px-3 items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            title={t(language, 'resume.print')}
            aria-label={t(language, 'resume.print')}
          >
            <Printer className="w-3.5 h-3.5 opacity-70" />
          </button>

          {/* COMPARTILHAR */}
          <div className="relative h-full flex items-center">
            <button
              type="button"
              onClick={() => {
                setShowShareMenu((prev) => !prev);
                setShowDownloadMenu(false);
              }}
              className={`h-full px-2.5 sm:px-3 flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer ${showShareMenu ? 'bg-zinc-200 dark:bg-zinc-900 text-blue-600 dark:text-blue-400' : ''
                }`}
              title={t(language, 'resume.shareResume')}
              aria-expanded={showShareMenu}
            >
              <Share2 className="w-3.5 h-3.5 opacity-70" />
            </button>

            {showShareMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowShareMenu(false)} />
                <div className="absolute top-full right-0 mt-2 w-54 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl overflow-hidden z-50 font-mono text-xs animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3.5 py-2 text-[10px] font-bold opacity-60 uppercase border-b border-zinc-100 dark:border-zinc-800 tracking-wider">
                    {t(language, 'resume.shareResume')}
                  </div>
                  <button
                    onClick={handleShareWhatsApp}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-800 dark:text-zinc-200 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center gap-2.5 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>WhatsApp</span>
                  </button>
                  <button
                    onClick={handleShareLinkedIn}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-800 dark:text-zinc-200 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center gap-2.5 cursor-pointer"
                  >
                    <Linkedin className="w-4 h-4 text-[#0A66C2] shrink-0" />
                    <span>LinkedIn</span>
                  </button>
                  <button
                    onClick={handleShareEmail}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-800 dark:text-zinc-200 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span>E-mail</span>
                    </span>
                    {emailCopiedFeedback && (
                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        {t(language, 'resume.linkCopied')}
                      </span>
                    )}
                  </button>
                  {typeof navigator !== 'undefined' && 'share' in navigator && (
                    <button
                      onClick={handleNativeShare}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-800 dark:text-zinc-200 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center gap-2.5 cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                      <span>{t(language, 'resume.otherApps')}</span>
                    </button>
                  )}
                  <button
                    onClick={handleCopyPdfLink}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-zinc-800 dark:text-zinc-200 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      {copiedLink ? (
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <LinkIcon className="w-4 h-4 opacity-60 shrink-0" />
                      )}
                      <span className="truncate">
                        {copiedLink
                          ? t(language, 'resume.linkCopied')
                          : t(language, 'resume.copyPdfLink')}
                      </span>
                    </span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* CTA PRIMÁRIO: BAIXAR MULTIFORMATO */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowDownloadMenu((prev) => !prev);
              setShowShareMenu(false);
            }}
            className="h-9 px-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-sans text-xs font-semibold tracking-wide transition-all shadow-md shadow-blue-900/20 ring-1 ring-inset ring-white/20 flex items-center gap-1.5 cursor-pointer active:scale-95"
            title={t(language, 'resume.staticDownload')}
            aria-expanded={showDownloadMenu}
          >
            <Download className="w-3.5 h-3.5" />
            <span>
              {language === 'PT'
                ? 'Baixar'
                : language === 'ES'
                  ? 'Descargar'
                  : language === 'FR'
                    ? 'Télécharger'
                    : 'Download'}
            </span>
            <ChevronDown className={`w-3 h-3 transition-transform ${showDownloadMenu ? 'rotate-180' : ''}`} />
          </button>

          {showDownloadMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowDownloadMenu(false)} />
              <div className="absolute top-full right-0 mt-2.5 w-64 rounded-2xl border border-zinc-200/90 dark:border-white/10 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-2xl shadow-2xl shadow-black/70 overflow-hidden z-50 font-sans animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 py-2.5 text-[11px] font-semibold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase border-b border-zinc-100 dark:border-white/5">
                  {t(language, 'resume.staticDownload')}
                </div>
                <div className="p-1.5 space-y-0.5">
                  <button
                    onClick={handleGeneratePdf}
                    disabled={isGeneratingPdf}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 transition-colors flex items-center justify-between cursor-pointer group disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 flex items-center justify-center shrink-0 text-red-500 dark:text-red-400">
                        {isGeneratingPdf ? (
                          <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <FileCheck className="w-4.5 h-4.5" />
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          {isGeneratingPdf
                            ? language === 'PT'
                              ? 'Gerando arquivo...'
                              : language === 'ES'
                                ? 'Generando archivo...'
                                : language === 'FR'
                                  ? 'Génération du fichier...'
                                  : 'Generating file...'
                            : t(language, 'resume.formatPdfTitle')}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{t(language, 'resume.formatPdfSub')}</div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => downloadStaticFile('txt')}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 transition-colors flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 flex items-center justify-center shrink-0 text-blue-500 dark:text-blue-400">
                        <FileText className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{t(language, 'resume.formatTxtTitle')}</div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{t(language, 'resume.formatTxtSub')}</div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => downloadStaticFile('md')}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/70 transition-colors flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 flex items-center justify-center shrink-0 text-emerald-500 dark:text-emerald-400">
                        <FileCode className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{t(language, 'resume.formatMdTitle')}</div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{t(language, 'resume.formatMdSub')}</div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* 2. BLOCO MODULAR DE CONTATO (NÍVEL WORKSPACE APP, FORA DO CURRÍCULO) */}
      {!isAuthenticated && (
        <div
          data-nosnippet="true"
          className={`mb-6 rounded-xl border divide-y overflow-hidden transition-all print:hidden ${theme === 'dark'
              ? 'bg-zinc-950/80 border-zinc-800 divide-zinc-800/80 text-zinc-200 shadow-xs'
              : 'bg-white border-zinc-200 divide-zinc-200 text-zinc-800 shadow-xs'
            }`}
        >
          {/* CABEÇALHO DO BLOCO: TÍTULO EXECUTIVO + SALVAGUARDA DE PRIVACIDADE */}
          <div className="px-4 py-2 bg-zinc-50/90 dark:bg-zinc-900/50 flex items-center justify-between">
            <h2 className="font-sans font-semibold text-xs text-zinc-900 dark:text-zinc-100 tracking-tight">
              {t(language, 'resume.gateTitle')}
            </h2>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-[10.5px] font-sans text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors flex items-center gap-1.5 cursor-pointer hover:underline"
            >
              <span>{t(language, 'footer.privacyLink')}</span>
            </button>
          </div>

          {/* LINHA 1: LINKEDIN COM CADEADO ABERTO (CANAL LIVRE / PÚBLICO) */}
          <div className="p-3.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2.5 pr-2 min-w-0">
              <Unlock className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5 sm:mt-0" strokeWidth={1.8} />
              <p className="font-sans text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {t(language, 'resume.gateRow1')}
              </p>
            </div>
            <a
              href="https://linkedin.com/in/thaleseverardo"
              target="_blank"
              rel="me noopener noreferrer"
              onClick={() => logAnalyticsEvent('social_outbound', { platform: 'linkedin', source: 'gate_web' })}
              className="h-8 font-sans font-medium text-xs text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 transition-colors flex items-center justify-center gap-1 shrink-0 cursor-pointer active:scale-95 group/link"
            >
              <span className="group-hover/link:underline">{t(language, 'auth.connectLinkedIn')}</span>
              <ExternalLink className="w-3 h-3 opacity-80 group-hover/link:opacity-100 shrink-0 transition-opacity" />
            </a>
          </div>

          {/* LINHA 2: LOGIN COM CADEADO FECHADO (CANAL PROTEGIDO POR CREDENCIAIS) */}
          <div className="p-3.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2.5 pr-2 min-w-0">
              <Lock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5 sm:mt-0" strokeWidth={1.8} />
              <p className="font-sans text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {t(language, 'resume.gateRow2')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (onOpenContact) onOpenContact();
                else signInWithGoogle();
              }}
              className="h-8 px-3.5 rounded-lg font-sans text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 shadow-xs transition-colors flex items-center justify-center gap-1.5 shrink-0 cursor-pointer active:scale-95"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{t(language, 'resume.gateButton')}</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. CORPO DO CV TIMBRADO (CONTAINER PURO DO DOCUMENTO EXECUTIVO - PADRÃO WYSIWYG) */}
      <article
        id="printable-resume-card"
        lang={language === 'PT' ? 'pt-BR' : language === 'ES' ? 'es-ES' : language === 'FR' ? 'fr-FR' : 'en-US'}
        className={`w-full cv-sheet-font leading-relaxed text-[13px] print:border-none print:shadow-none print:p-0 print:m-0 print:text-black p-5 sm:p-10 rounded-2xl border transition-all ${theme === 'dark'
            ? 'bg-[#0c0c0f]/80 border-zinc-800/80 text-zinc-200 shadow-xs'
            : 'bg-white border-zinc-200/90 text-zinc-800 shadow-xs'
          }`}
      >
        {/* CABEÇALHO DO CURRÍCULO (PADRÃO EXECUTIVO WYSIWYG: TELA & IMPRESSÃO IDÊNTICAS) */}
        <div className="border-b pb-4 sm:pb-5 mb-5 dark:border-zinc-800 border-zinc-200 print:border-zinc-300 print:pb-3 print:mb-3.5 overflow-hidden">
          <h1 className="text-[clamp(0.82rem,4vw,1.65rem)] font-bold tracking-tight whitespace-nowrap text-zinc-900 dark:text-zinc-100 leading-tight print:text-black">
            {PROFILE_DATA.name.toUpperCase()}
          </h1>
          <div className="text-[clamp(0.68rem,2.5vw,0.875rem)] font-medium text-zinc-700 dark:text-zinc-300 mt-1 flex flex-wrap sm:flex-nowrap items-center gap-x-2 gap-y-0.5 tracking-tight leading-tight print:text-zinc-800 print:text-[10pt]">
            <span>{getProfileTitle(language)}</span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-sans text-zinc-700 dark:text-zinc-300 leading-snug print:text-[9pt] print:mt-1.5">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px print:text-zinc-600" />
              <span className="font-medium">{getProfileLocation(language)}</span>
            </div>
          </div>

          {/* 1. LINHA DE CONTATOS INTERATIVA (EXCLUSIVA DE TELA, OCULTA NA IMPRESSÃO) */}
          <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-1.5 sm:gap-x-2.5 text-xs font-sans text-zinc-600 dark:text-zinc-400 print:hidden">
            {/* Bloco 1: Contatos Diretos */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {isAuthenticated ? (
                <>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors group cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 translate-y-px" />
                    <span className="hover:underline font-medium select-all">{email || t(language, 'resume.loading')}</span>
                  </a>
                  <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
                  <a
                    href={`https://wa.me/${phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors group cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 translate-y-px" />
                    <span className="hover:underline font-medium select-all">{phone || t(language, 'resume.loading')}</span>
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => (onOpenContact ? onOpenContact() : signInWithGoogle())}
                    className="group inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors cursor-pointer text-left"
                    title={t(language, 'resume.gateTitle')}
                  >
                    <Mail className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px" />
                    <span className="tracking-wide select-none font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-200">
                      thales••••••@•••••.com
                    </span>
                    <Lock className="w-3 h-3 text-amber-500 shrink-0 translate-y-px" strokeWidth={1.8} />
                  </button>
                  <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
                  <button
                    type="button"
                    onClick={() => (onOpenContact ? onOpenContact() : signInWithGoogle())}
                    className="group inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors cursor-pointer text-left"
                    title={t(language, 'resume.gateTitle')}
                  >
                    <Phone className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px" />
                    <span className="tracking-wide select-none font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-200">
                      +55 11 9••••-••••
                    </span>
                    <Lock className="w-3 h-3 text-amber-500 shrink-0 translate-y-px" strokeWidth={1.8} />
                  </button>
                </>
              )}
            </div>

            <span className="text-zinc-300 dark:text-zinc-700 select-none hidden sm:inline">|</span>

            {/* Bloco 2: Perfis Profissionais (URLs Canônicas com rel="me" para Knowledge Graph) */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <a
                href="https://linkedin.com/in/thaleseverardo"
                target="_blank"
                rel="me noopener noreferrer"
                onClick={() => logAnalyticsEvent('social_outbound', { platform: 'linkedin', source: 'cv_web' })}
                className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px" />
                <span className="hover:underline">LinkedIn</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
              <a
                href="https://github.com/thaleseverardo"
                target="_blank"
                rel="me noopener noreferrer"
                onClick={() => logAnalyticsEvent('social_outbound', { platform: 'github', source: 'cv_web' })}
                className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px" />
                <span className="hover:underline">GitHub</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700 select-none">|</span>
              <a
                href="https://thaleseverardo.github.io/thales-everardo-cv/"
                className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0 -translate-y-px" />
                <span className="hover:underline">{language === 'PT' ? 'Portfólio' : language === 'ES' ? 'Portafolio' : 'Portfolio'}</span>
              </a>
            </div>
          </div>

          {/* 2. LINHA DE CONTATOS DEDICADA PARA IMPRESSÃO / PDF (RASTREADOS COM ?src=cv_pdf) */}
          <div className="hidden print:flex flex-wrap items-center gap-x-2 gap-y-1 text-[9pt] font-sans text-zinc-700 mt-1.5">
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-zinc-600 shrink-0 translate-y-px" />
              <span>{email || 'thales••••••@•••••.com'}</span>
            </span>
            <span className="text-zinc-400 select-none">|</span>
            <span className="inline-flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-zinc-600 shrink-0 translate-y-px" />
              <span>{phone || '+55 11 9••••-••••'}</span>
            </span>
            <span className="text-zinc-400 select-none">|</span>
            <a
              href="https://linkedin.com/in/thaleseverardo"
              className="inline-flex items-center gap-1 text-inherit no-underline"
            >
              <Linkedin className="w-3.5 h-3.5 text-zinc-600 shrink-0 translate-y-px" />
              <span>linkedin.com/in/thaleseverardo</span>
            </a>
            <span className="text-zinc-400 select-none">|</span>
            <a
              href="https://github.com/thaleseverardo"
              className="inline-flex items-center gap-1 text-inherit no-underline"
            >
              <Github className="w-3.5 h-3.5 text-zinc-600 shrink-0 translate-y-px" />
              <span>github.com/thaleseverardo</span>
            </a>
            <span className="text-zinc-400 select-none">|</span>
            <a
              href="https://thaleseverardo.github.io/thales-everardo-cv/"
              className="inline-flex items-center gap-1 text-inherit no-underline"
            >
              <Globe className="w-3.5 h-3.5 text-zinc-600 shrink-0 translate-y-px" />
              <span>thaleseverardo.github.io/thales-everardo-cv</span>
            </a>
          </div>


        </div>

        {/* RESUMO PROFISSIONAL */}
        <div className="mb-6 space-y-2.5">
          <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
            {t(language, 'resume.executiveSummary')}
          </h2>
          <p className="text-sm leading-relaxed font-sans text-zinc-700 dark:text-zinc-300 cv-justified-text">
            {renderRichText(getProfileSummary(language))}
          </p>
        </div>

        {/* EXPERIÊNCIA PROFISSIONAL — ORDEM CRONOLÓGICA REVERSA (UNIFICADA EM PT/EN/ES/FR) */}
        <div className="mb-6 space-y-5 sm:space-y-6">
          <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
            {t(language, 'resume.coreExperience')}
          </h2>

          {getProfessionalNodes(language).map((node) => (
            <div key={node.id} className="space-y-1 text-xs sm:text-[13px]">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold gap-1 sm:gap-4">
                <div className="text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 print:text-black leading-snug">
                  <span className="font-bold mr-2">{node.company}</span>
                  <span className="opacity-40 font-normal mr-1.5">—</span>
                  <span className="text-zinc-700 dark:text-zinc-300 font-medium print:text-black">
                    {node.role}
                  </span>
                </div>
                <span className="font-mono text-[11px] opacity-70 shrink-0 sm:pt-0.5">
                  {node.period} | {node.location}
                </span>
              </div>

              {node.careerProgression && (
                <div className="text-[11px] font-sans font-medium text-blue-600/90 dark:text-blue-400/90 print:text-zinc-600 print:text-[8.5pt] italic pt-0.5 pb-0.5">
                  {node.careerProgression}
                </div>
              )}

              <div className="mt-1.5 space-y-1.5 text-xs sm:text-[12.5px] text-zinc-700 dark:text-zinc-300 leading-relaxed cv-justified-text">
                {(node.bullets || []).map((bulletText, bIdx) => (
                  <p key={bIdx} className="flex items-start gap-2">
                    <span className="text-zinc-400 select-none mt-1 text-[8px]">•</span>
                    <span>{renderRichText(bulletText)}</span>
                  </p>
                ))}
                <div className="font-mono text-[10.5px] opacity-70 pt-0.5 ml-4">
                  <strong>
                    {language === 'PT' ? 'Tecnologias:' : language === 'ES' ? 'Tecnologías:' : 'Technologies:'}
                  </strong>{' '}
                  {node.technologies.join(', ')}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SEÇÕES INFERIORES UNIFICADAS: SKILLS -> EDUCATION -> CERTIFICATIONS -> LANGUAGES */}
        <div className="mb-6 space-y-7">
          <div className="space-y-2.5">
            <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
              {language === 'PT'
                ? 'COMPETÊNCIAS TÉCNICAS & OPERACIONAIS'
                : language === 'FR'
                  ? 'COMPÉTENCES TECHNIQUES'
                  : language === 'ES'
                    ? 'COMPETENCIAS TÉCNICAS'
                    : 'TECHNICAL SKILLS & COMPETENCIES'}
            </h2>
            <div className="space-y-1.5 text-xs sm:text-[12.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              {getSkillsList(language).map((skill, idx) => (
                <p key={idx} className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>
                    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{skill.category}:</strong>{' '}
                    {skill.items}
                  </span>
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
              {language === 'PT'
                ? 'FORMAÇÃO ACADÊMICA & CREDENCIAIS'
                : language === 'FR'
                  ? 'FORMATION & DIPLÔMES'
                  : language === 'ES'
                    ? 'EDUCACIÓN Y CREDENCIALES'
                    : 'EDUCATION & CREDENTIALS'}
            </h2>
            <div className="space-y-3 text-xs sm:text-[13px]">
              {getDegreesList(language).map((deg, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold gap-1">
                    <div className="text-zinc-900 dark:text-zinc-100 print:text-black">
                      <span>{deg.title}</span>
                      <span className="opacity-40 font-normal mx-1.5">—</span>
                      <span className="text-zinc-700 dark:text-zinc-300 font-medium print:text-black">{deg.institution}</span>
                    </div>
                    <span className="font-mono text-[11px] opacity-70 shrink-0">{deg.period}</span>
                  </div>
                  {deg.wesEquivalency && (
                    <div className="text-[11.5px] font-sans leading-tight text-zinc-600 dark:text-zinc-400 print:text-zinc-700 pt-0.5 italic">
                      {deg.wesEquivalency}
                    </div>
                  )}
                  <p className="opacity-80 text-xs text-zinc-600 dark:text-zinc-400 leading-normal pt-0.5">
                    <em>
                      {language === 'PT' ? 'Disciplinas:' : language === 'ES' ? 'Asignaturas:' : language === 'FR' ? 'Cours :' : 'Coursework:'}
                    </em>{' '}
                    {deg.coursework}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
              {language === 'PT'
                ? 'CERTIFICAÇÕES & CURSOS ESPECIALIZADOS'
                : language === 'FR'
                ? 'CERTIFICATIONS & FORMATIONS SPÉCIALISÉES'
                : language === 'ES'
                ? 'CERTIFICACIONES Y CURSOS ESPECIALIZADOS'
                : 'CERTIFICATIONS & SPECIALIZED COURSES'}
            </h2>
            <div className="space-y-1 text-xs sm:text-[12.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              {getCertificationsList(language).map((cert, idx) => (
                <p key={idx} className="flex items-start gap-1.5">
                  <span className="text-zinc-400 select-none shrink-0">•</span>
                  <span>{renderRichText(cert.markdown || (cert.issuer ? `**${cert.title}** — ${cert.issuer}` : `**${cert.title}**`))}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-sans font-bold uppercase tracking-wider border-b pb-1.5 dark:border-zinc-800 border-zinc-200 text-zinc-900 dark:text-zinc-100 print:text-black">
              {language === 'PT' ? 'IDIOMAS' : language === 'FR' ? 'LANGUES' : language === 'ES' ? 'IDIOMAS' : 'LANGUAGES'}
            </h2>
            <p className="text-xs sm:text-[12.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              {getLanguagesLineText(language)}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};
