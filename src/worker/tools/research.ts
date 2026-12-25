/**
 * Fast Edge Company & Website Research Tool
 * Pre-scrapes visitor company websites or analyzes business names
 * to inject hyper-local operational context directly into Clibo before the call begins.
 */

export interface CompanyResearchResult {
  success: boolean;
  query: string;
  companyName: string;
  domain?: string;
  industry: string;
  location?: string;
  summary: string;
  injectedContext: string;
}

/**
 * Strips HTML tags and collapses whitespace
 */
function cleanText(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Infers industry based on keywords found on the page or in the business name
 */
function inferIndustry(text: string): { industry: string; typicalBottleneck: string } {
  const lower = text.toLowerCase();

  if (
    lower.includes('fruit') ||
    lower.includes('apple') ||
    lower.includes('pear') ||
    lower.includes('packhouse') ||
    lower.includes('cold storage') ||
    lower.includes('plaas') ||
    lower.includes('boerdery') ||
    lower.includes('citrus') ||
    lower.includes('orchard') ||
    lower.includes('harvest')
  ) {
    return {
      industry: 'Deciduous Fruit Farming & Packhouse Cold Storage',
      typicalBottleneck: 'Global G.A.P. spray record compliance, patchy cell signal in orchards, and manual cold-room temperature logging.',
    };
  }

  if (
    lower.includes('auto') ||
    lower.includes('motor') ||
    lower.includes('mechanic') ||
    lower.includes('workshop') ||
    lower.includes('hydraulic') ||
    lower.includes('tractor') ||
    lower.includes('diesel') ||
    lower.includes('spares')
  ) {
    return {
      industry: 'Automotive & Agricultural Machinery Workshop',
      typicalBottleneck: 'Missed calls while mechanics are under tractors/bakkies, delayed parts quoting, and handwritten job cards.',
    };
  }

  if (
    lower.includes('dent') ||
    lower.includes('clinic') ||
    lower.includes('doctor') ||
    lower.includes('health') ||
    lower.includes('patient') ||
    lower.includes('tandarts')
  ) {
    return {
      industry: 'Healthcare & Dental Practice',
      typicalBottleneck: 'Reception desk phone bottlenecks, patient intake paperwork, and appointment no-shows.',
    };
  }

  if (
    lower.includes('logistics') ||
    lower.includes('freight') ||
    lower.includes('truck') ||
    lower.includes('transport') ||
    lower.includes('cargo')
  ) {
    return {
      industry: 'Agri-Logistics & Freight Transport',
      typicalBottleneck: 'Truck turn-around time, delayed weighbridge paperwork, and Michell\'s Pass transit coordination.',
    };
  }

  return {
    industry: 'South African SME / Commercial Services',
    typicalBottleneck: 'Manual invoice capture, answering inquiries while out on site, and slow quotation follow-ups.',
  };
}

/**
 * Researches a business by website URL or business name
 */
export async function researchCompany(query: string): Promise<CompanyResearchResult> {
  const trimmed = query.trim();
  if (!trimmed) {
    return {
      success: false,
      query,
      companyName: 'Local Business',
      industry: 'General SME',
      summary: 'No query provided',
      injectedContext: '',
    };
  }

  // Check if query looks like a domain name (e.g. dutoit.co.za, www.site.com, or https://...)
  const isDomain = /^https?:\/\//i.test(trimmed) || /^[a-z0-9-]+(\.[a-z0-9-]+)+/i.test(trimmed);

  if (isDomain) {
    const url = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500); // 3.5s timeout for fast edge response

      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; ClayBytesBot/3.0; +https://claybytes.co.za)',
          Accept: 'text/html,application/xhtml+xml',
        },
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        const html = await response.text();

        // Extract title
        const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
        const title = titleMatch ? cleanText(titleMatch[1]) : '';

        // Extract meta description
        const metaMatch =
          html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ||
          html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i);
        const description = metaMatch ? cleanText(metaMatch[1]) : '';

        // Extract clean body sample
        const bodyText = cleanText(html).slice(0, 800);
        const combinedText = `${title} ${description} ${bodyText}`;

        const { industry, typicalBottleneck } = inferIndustry(combinedText);
        const companyName = title.split(/[-–|]/)[0].trim() || trimmed.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('.')[0];

        const summary = description || `${companyName} operates in ${industry}.`;
        const injectedContext = `[PRE-CALL INTELLIGENCE FOR CLIBO]:
- Client Website: ${url}
- Inferred Business Name: ${companyName}
- Industry: ${industry}
- Background Summary: ${summary}
- Typical Pain Point to Exploit: ${typicalBottleneck}
- INSTRUCTION: In your greeting, naturally mention their business name (${companyName}) and casually show you know they deal with ${industry}. Roast their likely bottleneck (${typicalBottleneck}) right off the bat!`;

        return {
          success: true,
          query,
          companyName,
          domain: url,
          industry,
          summary,
          injectedContext,
        };
      }
    } catch {
      // Fallback gracefully if website fetch fails/times out
    }
  }

  // Fallback for business names (not URLs or unresolvable URLs)
  const { industry, typicalBottleneck } = inferIndustry(trimmed);
  const companyName = trimmed;
  const summary = `${companyName} is an active enterprise in the ${industry} sector.`;
  const injectedContext = `[PRE-CALL INTELLIGENCE FOR CLIBO]:
- Client Business Name: ${companyName}
- Identified Industry: ${industry}
- Probable Operational Bottleneck: ${typicalBottleneck}
- INSTRUCTION: In your opening response, acknowledge ${companyName} directly, show you understand the ${industry} space, and challenge them on ${typicalBottleneck}!`;

  return {
    success: true,
    query,
    companyName,
    industry,
    summary,
    injectedContext,
  };
}
