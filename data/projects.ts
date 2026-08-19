// 项目列表

export type Project = {
  id: string;
  name: string;
  description: string;
  icon: string;
  githubUrl: string;
  tags: string[];
};

export const projectsData: Project[] = [
  {
    "id": "proj_github",
    "name": "GitHub 主页",
    "githubUrl": "https://github.com/cyhub1122",
    "description": "个人开源项目与代码仓库集合",
    "icon": "🚀",
    "tags": [
      "GitHub",
      "开源"
    ]
  },
];