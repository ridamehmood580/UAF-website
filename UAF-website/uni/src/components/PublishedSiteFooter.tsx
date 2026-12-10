'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { PrimitiveRenderer } from '../page-builder/PrimitiveRenderer';
import type { PrimitiveElement } from '../page-builder/elementPrimitives';
import { getSiteLinkDestination, normalizeSiteLinkLabel, withDefaultSiteLink } from '../lib/siteLinkDefaults';

type PublishedFooterData = { elements?: PrimitiveElement[] };

interface PublishedSiteFooterProps {
  data: PublishedFooterData;
  onOpenCalculator?: () => void;
  onOpenAdvisor?: () => void;
}

const withDefaultLinks = (element: PrimitiveElement): PrimitiveElement => {
  const linked = withDefaultSiteLink(element);
  const text = normalizeSiteLinkLabel(linked.text) === 'FACULTIES & PROGRAMS' ? 'Faculty & Staff' : linked.text;
  return {
  ...linked,
  ...(text !== linked.text ? { text } : {}),
  ...(element.menuItems?.length ? {
    menuItems: element.menuItems.map((item) => ({
      ...item,
      url: getSiteLinkDestination(item.label) || item.url,
      ...(item.children?.length ? { children: item.children.map((child) => ({ ...child, url: getSiteLinkDestination(child.label) || child.url })) } : {}),
    })),
  } : {}),
  };
};

export const PublishedSiteFooter: React.FC<PublishedSiteFooterProps> = ({ data, onOpenCalculator, onOpenAdvisor }) => {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const elements = data?.elements || [];
  const height = useMemo(() => Math.max(1, ...elements.map(element => (element.y || 0) + (element.height || 100))), [elements]);
  const footerBackground = elements.find(element =>
    element.type === 'container' && (element.x || 0) <= 0 && (element.y || 0) <= 0 && (element.width || 0) >= 1000
  )?.style?.bgColor || 'transparent';

  useEffect(() => {
    if (!host) return undefined;
    const resize = () => setScale(Math.min(1, host.clientWidth / 1200));
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    return () => observer.disconnect();
  }, [host]);

  return <div ref={setHost} className="w-full overflow-hidden" style={{ backgroundColor: footerBackground }}>
    <div style={{ width: 1200 * scale, height: height * scale, marginInline: 'auto' }}>
      <footer className="relative origin-top-left" style={{ width: 1200, height, transform: `scale(${scale})` }}>
        {elements.filter((element) => element.iconName !== 'Instagram' && normalizeSiteLinkLabel(element.text) !== 'MEET VC SECRETARIAT').map((element, layerIndex) => {
          const linkedElement = withDefaultLinks(element);
          return <div key={element.id} style={{ position: 'absolute', left: element.x || 0, top: element.y || 0, width: element.width || 260, height: element.height || 80, zIndex: layerIndex }}><PrimitiveRenderer
            el={linkedElement}
            preserveStyleColors
            onHyperlinkClick={(clickedElement, event) => {
              const clickedLabel = normalizeSiteLinkLabel(clickedElement.text);
              if (clickedLabel === 'MERIT CALCULATOR' || clickedLabel === 'ADMISSION MERIT CALCULATOR') {
                event.preventDefault();
                onOpenCalculator?.();
              } else if (clickedLabel === 'ASK UAF GUIDE' || clickedLabel === 'ASK UAF VIRTUAL GUIDE') {
                event.preventDefault();
                onOpenAdvisor?.();
              }
            }}
          /></div>;
        })}
      </footer>
    </div>
  </div>;
};
