/**
 * Genuine business information extracted strictly from Reference 2 (official logo)
 * and Reference 3 (existing website). No fabricated stats, reviews, or achievements.
 *
 * Items requiring client verification are tracked in `verificationNotes`.
 */

export const company = {
  brandName: 'Shreshta Associates',
  alternateWebName: 'Shreshta Solar', // Seen on existing website banner/headings
  phone: '+91 9110346929',
  phoneHref: 'tel:+919110346929',
  email: 'shreshtaassociates2014@gmail.com',
  emailHref: 'mailto:shreshtaassociates2014@gmail.com',
  tagline: 'Reliable Solar Energy for Homes, Businesses & Industry.',
  overview:
    'Renewable energy company providing solar solutions for residential, commercial, and industrial sectors, covering consultation, customized system design, installation, and ongoing maintenance support.',
  // Founding year is intentionally left null until client clarifies 2014 (logo) vs 2024 (existing site).
  foundedYear: null,
  branches: [
    {
      id: 'rajamahendravaram',
      label: 'Main Office',
      city: 'Rajamahendravaram',
      address:
        '#78-2-1/1, 2nd Floor, Beside Sri Kanya Inn Hotel, Old Somalamma Temple Road, Syamala Nagar, Rajamahendravaram, East Godavari, AP – 533103.',
    },
    {
      id: 'vizag',
      label: 'Vizag Branch',
      city: 'Visakhapatnam',
      address:
        '#50-50-30/3, TPT Colony, Near Gurudwara Jn., B.S. Layout, Seethammadhara, Visakhapatnam, A.P. 530013.',
    },
    {
      id: 'vijayawada',
      label: 'Vijayawada Branch',
      city: 'Vijayawada',
      address:
        '#22-3-14, Shyam Plaza, Bhagatsingh Road, Satyanarayana Puram, Above Apollo Pharmacy, Vijayawada – 520011.',
    },
    {
      id: 'nandyal',
      label: 'Nandyal Branch',
      city: 'Nandyal',
      address:
        'PAV Complex 20, Shop No. 1, Ground Floor, Old Rani Maharani Theatre Road, Nandyal, A.P – 518501.',
    },
  ],
  // Social icons appear on the existing website header, but actual profile URLs are unverified.
  socialLinks: [
    { id: 'facebook', label: 'Facebook', url: null },
    { id: 'instagram', label: 'Instagram', url: null },
    { id: 'youtube', label: 'YouTube', url: null },
    { id: 'linkedin', label: 'LinkedIn', url: null },
  ],
  // Schemes/agencies displayed as badges on the existing website hero banner.
  schemeReferences: [
    { id: 'nredcap', name: 'NREDCAP', verifiedStatus: 'pending-client-confirmation' },
    {
      id: 'pm-surya-ghar',
      name: 'PM Surya Ghar: Muft Bijli Yojana',
      verifiedStatus: 'pending-client-confirmation',
    },
  ],
  verificationNotes: [
    'Founding year discrepancy: Official logo states "SINCE 2014" (and email includes 2014), whereas existing website copy states "Founded in 2024".',
    'Primary public brand name: Confirm whether to standardize on "Shreshta Associates", "Shreshta Solar", or "Shreshta Associates — Solar Solutions".',
    'All 6 Solar Solutions descriptions and 3 Services descriptions on the existing site contained unrelated placeholder copy and require client-approved text.',
    'Confirm official relationship status (authorized dealer/partner/installer vs components used) for each listed brand and supply high-resolution logos.',
    'Confirm exact NREDCAP and PM Surya Ghar empanelment/authorization status and provide official badge artwork.',
    'Provide verified social media profile URLs (Facebook, Instagram, YouTube, LinkedIn).',
  ],
}
