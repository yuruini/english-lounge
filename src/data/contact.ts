export const contact = {
  email: 'hello@englishlounge.cn',
  wechat: {
    officialAccount: '大连易言EL英语角',
    // Add the approved image under public/ and set this to 'assets/images/wechat-contact-qr.png'.
    qrImage: null as string | null,
  },
  xiaohongshu: {
    searchTerm: '大连EL英语角',
  },
  douyin: {
    searchTerm: '大连EL英语角',
  },
  instagram: {
    handle: '@dalianenglishlounge',
    url: 'https://www.instagram.com/dalianenglishlounge/',
  },
}

// These entries stay hidden until both the confirmed handle and URL are supplied.
export const optionalSocialAccounts: { label: string; handle: string | null; url: string | null }[] = [
  { label: 'Facebook', handle: null, url: null },
  { label: 'TikTok', handle: null, url: null },
]
