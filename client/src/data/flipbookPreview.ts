const base = 'https://camnang.utech.edu.vn/salekit/flipbook';

export const previews = {
  all: {
    title: 'Hệ Sinh Thái Giáo Dục - Tập Đoàn Hải Phong',
    description: 'Khám phá cẩm nang của THPT Hà Nội, Cao đẳng CTECH và Đại học UTECH.',
    image: '/brochure/utech/flycam-campus.jpg',
  },
  thpt: {
    title: 'THPT Hà Nội | Trường Trung học Phổ thông Hà Nội',
    description: 'Khám phá chương trình học, đời sống học đường và hành trình từ lớp 10 đến lớp 12 tại THPT Hà Nội.',
    image: '/brochure/utech/logo-thpt.png',
  },
  ctech: {
    title: 'CTECH | Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa',
    description: 'Khám phá 7 khoa, 34 chuyên ngành và môi trường học tập, thực hành tại Cao đẳng CTECH.',
    image: '/brochure/ctech_logo_web.png',
  },
  utech: {
    title: 'UTECH | Trường Đại học Kỹ thuật – Công nghệ Bách Khoa',
    description: 'Khám phá các ngành đào tạo, môi trường học tập và đời sống sinh viên tại Đại học UTECH.',
    image: '/brochure/utech/logo-color.png',
  },
};

export function previewKey(path: string, search: string) {
  switch (path.replace(/\/$/, '')) {
    case '/salekit/thpt': return 'thpt';
    case '/utech/flipbook': return 'utech';
    case '/salekit/flipbook': {
      const school = new URLSearchParams(search).get('school');
      return school === 'thpt' || school === 'ctech' || school === 'utech' ? school : 'all';
    }
    default: return null;
  }
}

export function previewTags(key: keyof typeof previews) {
  const { title, description, image } = previews[key];
  const url = key === 'all' ? base : base + '?school=' + key;
  const picture = new URL(image, base).href;
  return {
    description,
    'og:type': 'website',
    'og:locale': 'vi_VN',
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:image': picture,
    'og:image:alt': title,
    'twitter:card': key === 'all' ? 'summary_large_image' : 'summary',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': picture,
  };
}
