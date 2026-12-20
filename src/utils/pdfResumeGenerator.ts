import { AppLanguage } from '../types';

export interface PdfExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  careerProgression?: string;
  bullets: string[];
  technologies: string[];
}

export interface PdfDegreeItem {
  title: string;
  institution: string;
  period: string;
  wesEquivalency?: string;
  coursework: string;
}

export interface PdfSkillItem {
  category: string;
  items: string;
}

export interface PdfCertItem {
  title: string;
  issuer?: string;
  markdown?: string;
}

export interface PdfResumePayload {
  language: AppLanguage;
  fullName: string;
  headline: string;
  locationLine: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  portfolioUrl: string;
  portfolioLabel: string;
  summaryTitle: string;
  summaryText: string;
  experienceTitle: string;
  experiences: PdfExperienceItem[];
  skillsTitle: string;
  skills: PdfSkillItem[];
  educationTitle: string;
  degrees: PdfDegreeItem[];
  certificationsTitle: string;
  certifications: PdfCertItem[];
  languagesTitle: string;
  languagesLine: string;
}

const BOLD_BULLET_PREFIX_RE =
  /^(Impacto Comercial:|Feito Técnico:|Solução:|Impacto de Negócio:|Logro Técnico:|Impact Commercial\s*:|Prouesse Technique\s*:|Solution\s*:|Business ROI:|Engineering Feat:)\s*(.+)$/i;

type StyledChunk = { text: string; bold: boolean };
type WordGroup = StyledChunk[];

function sanitizePdfText(input: string): string {
  return input
    .replace(/\u2192|\u2794/g, '->')
    .replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseMarkdownToWordGroups(raw: string): WordGroup[] {
  const cleaned = sanitizePdfText(raw);
  const rawSegments = cleaned.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  const segments: StyledChunk[] = rawSegments.map((seg) => {
    if (seg.startsWith('**') && seg.endsWith('**')) {
      return { text: seg.slice(2, -2), bold: true };
    }
    return { text: seg, bold: false };
  });

  const groups: WordGroup[] = [];
  let currentGroup: WordGroup = [];

  for (const seg of segments) {
    const pieces = seg.text.split(/(\s+)/);
    for (const piece of pieces) {
      if (!piece) continue;
      if (/^\s+$/.test(piece)) {
        if (currentGroup.length > 0) {
          groups.push(currentGroup);
          currentGroup = [];
        }
      } else {
        currentGroup.push({ text: piece, bold: seg.bold });
      }
    }
  }
  if (currentGroup.length > 0) {
    groups.push(currentGroup);
  }
  return groups;
}

export async function generateVectorResumePdf(payload: PdfResumePayload): Promise<void> {
  const { jsPDF } = await import('jspdf');

  const renderDocument = (fontScale: number, p1Breath: number, p2Breath: number) => {
    const pdf = new jsPDF({
      orientation: 'p',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    // Margens 0.53" (13.5mm) dentro da faixa 0.5"-0.6"
    const PAGE_W = 210;
    const PAGE_H = 297;
    const MARGIN_X = 13.5;
    const MARGIN_TOP = 13.5;
    const MARGIN_BOTTOM = 13.5;
    const CONTENT_W = PAGE_W - MARGIN_X * 2; // 183 mm
    const MAX_Y = PAGE_H - MARGIN_BOTTOM; // 283.5 mm

    let currentPage = 1;
    let page1EndY = MARGIN_TOP;
    let page2EndY = MARGIN_TOP;
    let page1OverflowedBeforeBreak = false;
    let y = MARGIN_TOP;

    const activeBreath = () => (currentPage === 1 ? p1Breath : p2Breath);
    const lineRelax = () => Math.min(1.26, 1 + (activeBreath() - 1) * 0.24);
    const sz = (pt: number) => +(pt * fontScale).toFixed(2);
    const lh = (mm: number) => +(mm * fontScale * lineRelax()).toFixed(2);
    const gap = (mm: number) => +(mm * activeBreath()).toFixed(2);

    // Espaço tipográfico previsível (em mm) baseado no corpo real em pt (0.30em = ~1.01mm @ 9.5pt)
    const getSpaceWidth = (fontSizePt: number): number => {
      return +(sz(fontSizePt) * 0.352778 * 0.30).toFixed(3);
    };

    // Calcula espaço óptico entre runs consecutivos de pesos diferentes (evita 'with15+' e 'Tecnologia·')
    const getTransitionGap = (prevBold: boolean, nextBold: boolean, prevText: string, nextText: string, fontSizePt: number): number => {
      const base = getSpaceWidth(fontSizePt);
      if (!prevBold && nextBold) return +(base + 0.55 * fontScale).toFixed(3);
      if (prevBold && !nextBold) return +(base + 0.22 * fontScale).toFixed(3);
      if (nextText.startsWith('·') || prevText.endsWith('·')) return +(base + 0.35 * fontScale).toFixed(3);
      return base;
    };

    // Agrupa palavras em linhas com run-batching (espaços ASCII literais dentro do mesmo peso)
    const layoutRichLines = (
      rawMarkdown: string,
      maxWidth: number,
      fontSizePt: number
    ): StyledChunk[][] => {
      const groups = parseMarkdownToWordGroups(rawMarkdown);
      if (groups.length === 0) return [];
      const spaceW = getSpaceWidth(fontSizePt);

      const lines: StyledChunk[][] = [];
      let currentLine: StyledChunk[] = [];
      let cx = 0;

      for (const group of groups) {
        let groupW = 0;
        for (const chunk of group) {
          pdf.setFont('helvetica', chunk.bold ? 'bold' : 'normal');
          pdf.setFontSize(sz(fontSizePt));
          groupW += pdf.getTextWidth(chunk.text);
        }

        const hasPrefix = currentLine.length > 0;
        const lastChunk = hasPrefix ? currentLine[currentLine.length - 1] : null;
        const interSpace = lastChunk
          ? getTransitionGap(lastChunk.bold, group[0].bold, lastChunk.text, group[0].text, fontSizePt)
          : 0;
        const neededW = (hasPrefix ? interSpace : 0) + groupW;

        if (hasPrefix && cx + neededW > maxWidth) {
          lines.push(currentLine);
          currentLine = [...group];
          cx = groupW;
        } else {
          if (hasPrefix) {
            if (lastChunk && lastChunk.bold === group[0].bold && !group[0].text.startsWith('·') && !lastChunk.text.endsWith('·')) {
              lastChunk.text += ' ' + group[0].text;
              currentLine.push(...group.slice(1));
            } else {
              currentLine.push({ text: ' ', bold: false }, ...group);
            }
            cx += neededW;
          } else {
            currentLine.push(...group);
            cx += groupW;
          }
        }
      }

      if (currentLine.length > 0) {
        lines.push(currentLine);
      }

      // Mescla somente chunks consecutivos que não são separadores de espaço explícito
      return lines;
    };

    const drawRichMarkdownText = (
      rawMarkdown: string,
      startX: number,
      maxWidth: number,
      fontSizePt: number,
      lineHeightMm: number,
      bulletChar?: string
    ) => {
      const lines = layoutRichLines(rawMarkdown, maxWidth, fontSizePt);
      if (lines.length === 0) return;

      if (bulletChar) {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(sz(fontSizePt));
        pdf.setTextColor(107, 114, 128);
        pdf.text(bulletChar, startX - 3.2, y);
      }

      lines.forEach((chunks, lineIdx) => {
        const lineY = y + lineIdx * lineHeightMm;
        let rx = startX;

        for (let i = 0; i < chunks.length; i++) {
          const chunk = chunks[i];

          // Token explícito de espaço entre runs de pesos diferentes ou ao redor de '·'
          if (chunk.text === ' ') {
            const prev = chunks[i - 1];
            const next = chunks[i + 1];
            if (prev && next) {
              rx += getTransitionGap(prev.bold, next.bold, prev.text, next.text, fontSizePt);
            } else {
              rx += getSpaceWidth(fontSizePt);
            }
            continue;
          }

          pdf.setFont('helvetica', chunk.bold ? 'bold' : 'normal');
          pdf.setFontSize(sz(fontSizePt));
          pdf.setTextColor(chunk.bold ? 17 : 31, chunk.bold ? 24 : 41, chunk.bold ? 39 : 55);
          pdf.text(chunk.text, rx, lineY);
          rx += pdf.getTextWidth(chunk.text);
        }
      });

      y += lines.length * lineHeightMm;
    };

    const addPageTwoHeader = () => {
      if (currentPage === 1) {
        page1EndY = y;
      }
      pdf.addPage('a4', 'p');
      currentPage += 1;
      y = MARGIN_TOP;

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(sz(8.5));
      pdf.setTextColor(55, 65, 81);
      pdf.text(sanitizePdfText(payload.fullName.toUpperCase()), MARGIN_X, y);

      const pageLabel =
        payload.language === 'PT'
          ? `Página ${currentPage} de 2`
          : payload.language === 'FR'
          ? `Page ${currentPage} sur 2`
          : payload.language === 'ES'
          ? `Página ${currentPage} de 2`
          : `Page ${currentPage} of 2`;

      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(107, 114, 128);
      pdf.text(pageLabel, PAGE_W - MARGIN_X, y, { align: 'right' });

      y += 1.9;
      pdf.setDrawColor(209, 213, 219);
      pdf.setLineWidth(0.25);
      pdf.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
      y += gap(5.2);
    };

    const ensureSpace = (neededMm: number) => {
      if (y + neededMm > MAX_Y) {
        addPageTwoHeader();
      }
    };

    const drawSectionHeader = (title: string) => {
      ensureSpace(lh(10));
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(sz(10.5));
      pdf.setTextColor(17, 24, 39);
      pdf.text(sanitizePdfText(title.toUpperCase()), MARGIN_X, y);
      y += gap(1.5);
      pdf.setDrawColor(209, 213, 219);
      pdf.setLineWidth(0.28);
      pdf.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
      y += gap(4.4);
    };

    const drawSplitHeaderRow = (
      leftText: string,
      rightText: string,
      leftSizePt: number,
      rightSizePt: number,
      lineHeightMm: number
    ) => {
      const cleanLeft = sanitizePdfText(leftText);
      const cleanRight = sanitizePdfText(rightText);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(sz(rightSizePt));
      const rightW = pdf.getTextWidth(cleanRight);

      const minGutter = 4.5;
      const maxLeftW = Math.max(60, CONTENT_W - rightW - minGutter);

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(sz(leftSizePt));
      const leftLines: string[] = pdf.splitTextToSize(cleanLeft, maxLeftW);

      pdf.setTextColor(17, 24, 39);
      pdf.text(leftLines[0] || '', MARGIN_X, y);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(sz(rightSizePt));
      pdf.setTextColor(107, 114, 128);
      pdf.text(cleanRight, PAGE_W - MARGIN_X, y, { align: 'right' });

      if (leftLines.length > 1) {
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(sz(leftSizePt));
        pdf.setTextColor(17, 24, 39);
        for (let i = 1; i < leftLines.length; i++) {
          y += lineHeightMm;
          pdf.text(leftLines[i], MARGIN_X, y);
        }
      }

      y += lineHeightMm;
    };

    const drawPipeSeparatedTokens = (
      tokens: Array<{ label: string; url?: string }>,
      fontSizePt: number,
      lineHeightMm: number
    ) => {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(sz(fontSizePt));

      const sep = '  |  ';
      const sepW = pdf.getTextWidth(sep);
      let cx = MARGIN_X;
      let isLineStart = true;

      for (const token of tokens) {
        const cleanLabel = sanitizePdfText(token.label);
        if (!cleanLabel) continue;
        const tokenW = pdf.getTextWidth(cleanLabel);

        if (!isLineStart && cx + sepW + tokenW > PAGE_W - MARGIN_X) {
          cx = MARGIN_X;
          y += lineHeightMm;
          isLineStart = true;
        }

        if (!isLineStart) {
          pdf.setTextColor(156, 163, 175);
          pdf.text(sep, cx, y);
          cx += sepW;
        }

        if (tokenW > CONTENT_W) {
          const wrapped: string[] = pdf.splitTextToSize(cleanLabel, CONTENT_W);
          pdf.setTextColor(31, 41, 55);
          wrapped.forEach((line, idx) => {
            pdf.text(line, MARGIN_X, y + idx * lineHeightMm);
          });
          y += (wrapped.length - 1) * lineHeightMm;
          cx = MARGIN_X + pdf.getTextWidth(wrapped[wrapped.length - 1] || '');
        } else {
          if (token.url) {
            pdf.setTextColor(37, 99, 235);
            pdf.textWithLink(cleanLabel, cx, y, { url: token.url });
          } else {
            pdf.setTextColor(55, 65, 81);
            pdf.text(cleanLabel, cx, y);
          }
          cx += tokenW;
        }

        isLineStart = false;
      }
      y += lineHeightMm;
    };

    // =========================================================================
    // 1. CABEÇALHO EXECUTIVO
    // =========================================================================
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(sz(15.5));
    pdf.setTextColor(17, 24, 39);
    pdf.text(sanitizePdfText(payload.fullName.toUpperCase()), MARGIN_X, y);
    y += gap(5.0);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(sz(10.0));
    pdf.setTextColor(55, 65, 81);
    const headlineLines: string[] = pdf.splitTextToSize(sanitizePdfText(payload.headline), CONTENT_W);
    headlineLines.forEach((line) => {
      pdf.text(line, MARGIN_X, y);
      y += lh(4.0);
    });
    y += gap(0.35);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(sz(9.3));
    pdf.setTextColor(75, 85, 99);
    pdf.text(sanitizePdfText(payload.locationLine), MARGIN_X, y);
    y += gap(4.0);

    const contactTokens: Array<{ label: string; url?: string }> = [];
    if (payload.email && !payload.email.includes('••••')) {
      contactTokens.push({ label: `Email: ${payload.email}`, url: `mailto:${payload.email}` });
    } else {
      contactTokens.push({ label: `Email: ${payload.email || 'thales••••••@•••••.com'}` });
    }

    if (payload.phone && !payload.phone.includes('••••')) {
      const digits = payload.phone.replace(/[^0-9]/g, '');
      contactTokens.push({ label: `Phone: ${payload.phone}`, url: `https://wa.me/${digits}` });
    } else {
      contactTokens.push({ label: `Phone: ${payload.phone || '+55 11 9••••-••••'}` });
    }

    contactTokens.push(
      { label: `LinkedIn: ${payload.linkedinLabel}`, url: payload.linkedinUrl },
      { label: `GitHub: ${payload.githubLabel}`, url: payload.githubUrl },
      { label: `Portfolio: ${payload.portfolioLabel}`, url: payload.portfolioUrl }
    );

    drawPipeSeparatedTokens(contactTokens, 9.0, lh(3.85));

    y -= lh(0.6);
    pdf.setDrawColor(209, 213, 219);
    pdf.setLineWidth(0.32);
    pdf.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
    y += gap(4.8);

    // =========================================================================
    // 2. PROFESSIONAL SUMMARY
    // =========================================================================
    drawSectionHeader(payload.summaryTitle);
    drawRichMarkdownText(payload.summaryText, MARGIN_X, CONTENT_W, 9.5, lh(3.85));
    y += gap(4.2);

    // =========================================================================
    // 3. PROFESSIONAL EXPERIENCE (Pág 1: Nexa, Summerhill, Altitude; Pág 2: Atento)
    // =========================================================================
    drawSectionHeader(payload.experienceTitle);

    payload.experiences.forEach((exp, idx) => {
      if (idx === 3) {
        if (currentPage > 1) {
          page1OverflowedBeforeBreak = true;
        } else {
          addPageTwoHeader();
          const contLabel =
            payload.language === 'PT'
              ? ' (Continuação)'
              : payload.language === 'FR'
              ? ' (Suite)'
              : payload.language === 'ES'
              ? ' (Continuación)'
              : ' (Continued)';
          drawSectionHeader(payload.experienceTitle + contLabel);
        }
      }

      const normalizedBullets = exp.bullets.map((b) => {
        const clean = sanitizePdfText(b);
        if (clean.includes('**')) return clean;
        const m = clean.match(BOLD_BULLET_PREFIX_RE);
        return m ? `**${m[1]}** ${m[2]}` : clean;
      });

      const estBulletsHeight = normalizedBullets.reduce((acc, b) => {
        const lineCount = layoutRichLines(b, CONTENT_W - 4.2, 9.5).length;
        return acc + lineCount * lh(3.85) + gap(1.1);
      }, 0);
      ensureSpace(gap(13) + estBulletsHeight);

      const headerRole = `${exp.company} — ${exp.role}`;
      const isLongJobHeader = headerRole.length > 58;
      drawSplitHeaderRow(
        headerRole,
        `${exp.period} | ${exp.location}`,
        isLongJobHeader ? 8.85 : 9.7,
        isLongJobHeader ? 8.2 : 8.8,
        lh(3.9)
      );
      y += gap(0.6);

      if (exp.careerProgression) {
        pdf.setFont('helvetica', 'italic');
        pdf.setFontSize(sz(8.8));
        pdf.setTextColor(37, 99, 235);
        const progLines: string[] = pdf.splitTextToSize(sanitizePdfText(exp.careerProgression), CONTENT_W);
        progLines.forEach((line) => {
          pdf.text(line, MARGIN_X, y);
          y += lh(3.65);
        });
        y += gap(0.9);
      }

      normalizedBullets.forEach((bulletMd) => {
        drawRichMarkdownText(bulletMd, MARGIN_X + 4.2, CONTENT_W - 4.2, 9.5, lh(3.85), '•');
        y += gap(1.15);
      });

      y += gap(0.45);
      const techLabel = payload.language === 'PT' ? '**Tecnologias:**' : payload.language === 'ES' ? '**Tecnologías:**' : '**Technologies:**';
      drawRichMarkdownText(`${techLabel} ${exp.technologies.join(', ')}`, MARGIN_X, CONTENT_W, 8.9, lh(3.65));

      y += idx === 2 ? gap(1.5) : gap(4.4);
    });

    // =========================================================================
    // 4. TECHNICAL SKILLS & COMPETENCIES
    // =========================================================================
    drawSectionHeader(payload.skillsTitle);
    payload.skills.forEach((skill) => {
      ensureSpace(lh(10));
      drawRichMarkdownText(`**${skill.category}:** ${skill.items}`, MARGIN_X + 4.2, CONTENT_W - 4.2, 9.4, lh(3.78), '•');
      y += gap(1.2);
    });
    y += gap(3.6);

    // =========================================================================
    // 5. EDUCATION & CREDENTIALS
    // =========================================================================
    drawSectionHeader(payload.educationTitle);
    payload.degrees.forEach((deg) => {
      ensureSpace(lh(15));
      drawSplitHeaderRow(`${deg.title} — ${deg.institution}`, deg.period, 8.65, 8.3, lh(3.8));
      y += gap(0.4);

      if (deg.wesEquivalency) {
        pdf.setFont('helvetica', 'italic');
        pdf.setFontSize(sz(8.9));
        pdf.setTextColor(55, 65, 81);
        pdf.text(sanitizePdfText(deg.wesEquivalency), MARGIN_X, y);
        y += lh(3.7) + gap(0.4);
      }

      const cwLabel = payload.language === 'PT' ? '**Disciplinas:**' : payload.language === 'ES' ? '**Asignaturas:**' : payload.language === 'FR' ? '**Cours :**' : '**Coursework:**';
      drawRichMarkdownText(`${cwLabel} ${deg.coursework}`, MARGIN_X, CONTENT_W, 9.1, lh(3.7));
      y += gap(2.8);
    });
    y += gap(1.4);

    // =========================================================================
    // 6. CERTIFICATIONS & SPECIALIZED COURSES (8.35pt evita órfão '2016)')
    // =========================================================================
    drawSectionHeader(payload.certificationsTitle);
    payload.certifications.forEach((cert) => {
      ensureSpace(lh(6));
      const certMd = cert.markdown
        ? cert.markdown
        : cert.issuer
        ? `**${cert.title}** — ${cert.issuer}`
        : `**${cert.title}**`;
      drawRichMarkdownText(certMd, MARGIN_X + 4.2, CONTENT_W - 4.2, 8.35, lh(3.62), '•');
      y += gap(1.0);
    });
    y += gap(3.4);

    // =========================================================================
    // 7. LANGUAGES
    // =========================================================================
    drawSectionHeader(payload.languagesTitle);
    const langTokens = payload.languagesLine
      .split('|')
      .map((seg) => ({ label: seg.trim() }))
      .filter((t) => Boolean(t.label));
    drawPipeSeparatedTokens(langTokens, 9.3, lh(3.85));

    if (currentPage === 1) {
      page1EndY = y;
    } else {
      page2EndY = y;
    }

    return { pdf, page1OverflowedBeforeBreak, page1EndY, page2EndY, totalPages: pdf.getNumberOfPages() };
  };

  // PASSADA 1: Maximiza conforto visual da Página 1 (meta: ~88-93% preenchida)
  const P1_BREATH_CANDIDATES = [1.85, 1.72, 1.60, 1.48, 1.36, 1.24, 1.12, 1.0];
  let bestP1Breath = 1.0;
  for (const b1 of P1_BREATH_CANDIDATES) {
    const test = renderDocument(1.0, b1, 1.0);
    if (!test.page1OverflowedBeforeBreak && test.page1EndY <= 276) {
      bestP1Breath = b1;
      break;
    }
  }

  // PASSADA 2: Maximiza conforto visual da Página 2 independentemente (meta: ~90-94% preenchida)
  const P2_BREATH_CANDIDATES = [1.65, 1.52, 1.40, 1.30, 1.20, 1.12, 1.05, 1.0];
  let finalResult = renderDocument(1.0, bestP1Breath, 1.0);
  for (const b2 of P2_BREATH_CANDIDATES) {
    const test = renderDocument(1.0, bestP1Breath, b2);
    if (!test.page1OverflowedBeforeBreak && test.totalPages === 2 && test.page2EndY <= 279) {
      finalResult = test;
      break;
    }
  }

  // FALLBACK DE SEGURANÇA (para idiomas muito longos)
  if (finalResult.totalPages > 2 || finalResult.page1OverflowedBeforeBreak) {
    for (const fs of [0.97, 0.93, 0.89, 0.84]) {
      const test = renderDocument(fs, 1.0, 1.0);
      finalResult = test;
      if (!test.page1OverflowedBeforeBreak && test.totalPages <= 2) {
        break;
      }
    }
  }

  finalResult.pdf.save(`Thales_Everardo_CV_${payload.language}.pdf`);
}
