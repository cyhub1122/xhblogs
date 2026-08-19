// 相册数据（替换成你的照片即可）
export interface Photo { url: string; caption?: string; }
export interface Album { id: string; title: string; description: string; cover: string; date: string; photos: Photo[]; }

export const albums: Album[] = [
  {
    "id": "daily",
    "title": "日常",
    "description": "生活碎片（替换成你的照片）",
    "cover": "https://github.com/cyhub1122.png",
    "date": "2026.08",
    "photos": [
      {
        "url": "https://github.com/cyhub1122.png",
        "caption": "头像"
      }
    ]
  }
];