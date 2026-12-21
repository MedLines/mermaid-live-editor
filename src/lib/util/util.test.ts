import { describe, expect, it } from 'vitest';
import { getDiagramEditorUrl, getFlowSignUpUrl, getSignUpUrl } from './util';

const utmMedium = 'editorSelection';

describe('mermaid.ai CTA URLs', () => {
  it('links to sign-up with the campaign attached', () => {
    const url = new URL(
      getSignUpUrl({ utmCampaign: 'visual_editor_2027', utmMedium: 'banner_ad' })
    );
    expect(url.pathname).toBe('/app/sign-up');
    expect(Object.fromEntries(url.searchParams)).toEqual({
      utm_campaign: 'visual_editor_2027',
      utm_medium: 'banner_ad',
      utm_source: 'mermaid_live_editor'
    });
  });

  it('signs up into Mermaid Flow with the campaign attached', () => {
    const url = new URL(getFlowSignUpUrl({ utmCampaign: 'flow_nov26', utmMedium }));
    expect(url.pathname).toBe('/app/sign-up');
    expect(Object.fromEntries(url.searchParams)).toEqual({
      redirect: '/flow/new',
      utm_campaign: 'flow_nov26',
      utm_medium: utmMedium,
      utm_source: 'mermaid_live_editor'
    });
  });

  it('opens the diagram editor cold start with the campaign attached', () => {
    const url = new URL(getDiagramEditorUrl({ utmCampaign: 'visual_editor_nov26', utmMedium }));
    expect(url.pathname).toBe('/app/diagrams/new');
    expect(Object.fromEntries(url.searchParams)).toEqual({
      entryPoint: 'onboarding',
      utm_campaign: 'visual_editor_nov26',
      utm_medium: utmMedium,
      utm_source: 'mermaid_live_editor'
    });
  });
});
