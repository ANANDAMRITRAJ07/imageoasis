import { site } from './site'

export const privacy = {
  path: '/privacy',
  title: 'Privacy policy',
  metaTitle: `Privacy policy | ${site.name}`,
  description: `How ${site.name} handles your information.`,
  intro: `${site.name} is a directory of wallpaper sites, run by ${site.author.name} (${site.publisher}). We collect very little information. This page explains what we collect, why, and which other services are involved.`,
  sections: [
    {
      title: 'What we collect',
      paras: [
        'You can use the site without an account. We only receive what you choose to send us, plus the basic technical data that comes with any website visit.',
      ],
      list: [
        'Suggest a site form: the site name, link and reason you enter, and your email if you add one.',
        'Newsletter form: your email address.',
        'Technical data: our hosting provider processes your IP address and basic request details, such as browser type and pages requested, to deliver the site and keep it secure.',
      ],
    },
    {
      title: 'Cookies and tracking',
      paras: [
        'We do not use accounts, advertising cookies or tracking pixels. If we add analytics, ads or similar tools in the future, we will update this page.',
      ],
    },
    {
      title: 'Other services involved',
      list: [
        'Our hosting provider delivers the website.',
        `Our form provider (${site.formProvider}) receives what you submit in the forms.`,
        'Google Fonts supplies our typefaces, and Google\'s favicon service supplies the small site logos on each card. Your browser requests these directly from Google, which can include your IP address.',
        'We may load our list of sites from a published Google Sheet.',
      ],
      paras: [
        'Each of these services has its own privacy policy.',
      ],
    },
    {
      title: 'Links to other websites',
      paras: [
        'Our cards link to sites we do not run. When you click Visit site, that website\'s own privacy policy and terms apply.',
      ],
    },
    {
      title: 'How we use information',
      list: [
        'To reply to you if you wrote to us or left an email with a suggestion.',
        'To review the sites you suggest.',
        'To send the newsletter, if you subscribed.',
        'To keep the site running and secure.',
      ],
      paras: ['We do not sell your information.'],
    },
    {
      title: 'How long we keep it',
      paras: [
        'We keep suggestions and newsletter emails until you ask us to delete them or we stop using them. Hosting logs are kept by our hosting provider for its own retention period.',
      ],
    },
    {
      title: 'Your choices',
      paras: [
        'You can ask to see, correct or delete the information you sent us, or to be removed from the newsletter, by emailing us. Depending on where you live, you may have additional legal rights, and we will respect them.',
      ],
    },
    {
      title: 'Children',
      paras: [
        `${site.name} is not aimed at young children, and we do not knowingly collect their information.`,
      ],
    },
    {
      title: 'Changes to this policy',
      paras: [
        'We may update this policy from time to time. The date at the top shows when it last changed.',
      ],
    },
    {
      title: 'Contact',
      paras: ['Questions about this policy? Email us at:'],
      mail: true,
    },
  ],
}

export const terms = {
  path: '/terms',
  title: 'Terms of use',
  metaTitle: `Terms of use | ${site.name}`,
  description: `The terms for using ${site.name}.`,
  intro: `${site.name} is run by ${site.author.name} (${site.publisher}). By using the site you agree to these terms. If you do not agree, please do not use the site.`,
  sections: [
    {
      title: 'What we are',
      paras: [
        `${site.name} is a directory that links to wallpaper websites. We do not host, sell or distribute the wallpapers. They belong to the websites we link to and to their creators.`,
      ],
    },
    {
      title: 'Third-party sites',
      paras: [
        'We do not control the sites we list and are not responsible for their content, availability, prices or licenses. Labels such as Free, Freemium, Paid and resolution badges are a guide and can go out of date. Please check the site itself, including its license, before you download or pay for anything.',
      ],
    },
    {
      title: 'No affiliation',
      paras: [
        'Names and logos of listed sites belong to their owners. Listing a site does not mean we are affiliated with it or that it endorses us.',
      ],
    },
    {
      title: 'Using the site',
      paras: ['Please use the site lawfully. You agree not to:'],
      list: [
        'interfere with or attack the site or its servers,',
        'use automated tools that put unreasonable load on the site,',
        'copy the site\'s design or text wholesale.',
      ],
    },
    {
      title: 'Suggestions',
      paras: [
        'When you suggest a site, you confirm the information you send is yours to share. We may use it to decide what to list, and we have no obligation to list any site.',
      ],
    },
    {
      title: 'Site owners',
      paras: [
        'If you own a listed site and want its details corrected or removed, email us and we will look at it promptly.',
      ],
    },
    {
      title: 'Our content',
      paras: [
        `The design, text and code of ${site.name}, apart from third-party names and logos, belong to us.`,
      ],
    },
    {
      title: 'No warranty',
      paras: [
        'The site is provided as it is, without promises that it will be error-free, always available, or that the information on it is complete or current.',
      ],
    },
    {
      title: 'Limit of liability',
      paras: [
        'To the extent the law allows, we are not liable for any loss arising from your use of the site or from sites we link to.',
      ],
    },
    {
      title: 'Changes to these terms',
      paras: [
        'We may update these terms. The date at the top shows when they last changed. Continuing to use the site means you accept the updated terms.',
      ],
    },
    ...(site.jurisdiction
      ? [
          {
            title: 'Governing law',
            paras: [`These terms are governed by ${site.jurisdiction}.`],
          },
        ]
      : []),
    {
      title: 'Contact',
      paras: ['Questions about these terms? Email us at:'],
      mail: true,
    },
  ],
}