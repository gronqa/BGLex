export const firm = {
  name: 'Kancelaria Adwokacka Adwokat Barbara Babka',
  description: 'Adwokat Barbara Babka w Katowicach i Żorach. Rozwody, prawo rodzinne i karne, dozór elektroniczny (SDE) oraz odszkodowania z OC i za błędy medyczne.',
  phones: ['+48 790 772 130', '+48 507 771 073'].map(display => ({
    display,
    telephone: display.replaceAll(' ', ''),
  })),
  email: 'adwokat.barbara.babka@gmail.com',
  address: {
    streetAddress: 'ul. Mikołaja Kopernika 12/7',
    postalCode: '40-064',
    addressLocality: 'Katowice',
    addressRegion: 'śląskie',
    addressCountry: 'PL',
  },
  map: 'https://www.google.com/maps/place/Miko%C5%82aja+Kopernika+12,+40-064+Katowice/@50.2548059,19.0120048,17z/data=!3m1!4b1!4m6!3m5!1s0x4716ce4671b00869:0x3ca5cc4c476fa406!8m2!3d50.2548025!4d19.0145797!16s%2Fg%2F11q2n77ngx',
  nip: '6511639806',
  regon: '384043894',
};

const branchAddress = {
  streetAddress: 'Al. Jana Pawła II 4',
  postalCode: '44-240',
  addressLocality: 'Żory',
  addressRegion: 'śląskie',
  addressCountry: 'PL',
};

export const branch = {
  label: 'Filia Kancelarii Adwokackiej w Żorach',
  path: '/adwokat-zory/',
  address: branchAddress,
  map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(
    `${branchAddress.streetAddress}, ${branchAddress.postalCode} ${branchAddress.addressLocality}, Polska`
  ),
};

export const offices = [
  { address: firm.address, map: firm.map, label: '' },
  branch,
];

export const portrait = {
  src: '/images/barbara-babka.webp',
  width: 886,
  height: 886,
};

export const practiceAreaTitles = {
  cywilne: 'Prawo Cywilne',
  rodzinne: 'Prawo Rodzinne',
  karne: 'Prawo Karne',
  gospodarcze: 'Prawo Gospodarcze',
};
