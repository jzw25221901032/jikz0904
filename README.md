# 校园个人简介主页

一个现代化的校园个人简介小主页，支持连接GitHub仓库展示项目。

## 🌟 功能特性

- **个人信息展示** - 头像、姓名、专业、学校等基本信息
- **数据统计卡片** - GPA、获奖证书、GitHub项目数量
- **GitHub仓库连接** - 自动获取并展示GitHub仓库列表
- **荣誉奖项展示** - 展示获得的奖项和证书
- **联系方式** - 邮箱、GitHub、LinkedIn等社交链接

## 🎨 设计特点

- 渐变背景和玻璃拟态效果
- 平滑滚动和悬停动画
- 响应式设计，支持移动端
- 使用Tailwind CSS和Font Awesome图标

## 📸 网页预览

![校园个人简介主页预览](https://via.placeholder.com/800x400/6366f1/ffffff?text=%E6%A0%A1%E5%9B%AD%E4%B8%AA%E4%BA%BA%E7%AE%80%E4%BB%8B%E4%B8%BB%E9%A1%B5+-+Campus+Profile+Homepage)

## 🚀 快速开始

### 安装依赖

本项目使用CDN引入依赖，无需额外安装。

### 运行项目

```bash
# 克隆仓库
git clone https://github.com/jzw25221901032/jikz0904.git

# 进入项目目录
cd jikz0904

# 启动本地服务器
python -m http.server 8000
```

然后在浏览器中访问 http://localhost:8000

## 📁 项目结构

```
jikz0904/
├── index.html          # 主页面结构
├── styles.css          # 自定义样式和动画效果
├── script.js           # GitHub仓库连接功能
├── images/             # 图片资源
├── generate_avatar.js  # 辅助脚本
└── README.md           # 项目说明文档
```

## 🔧 自定义配置

### 修改GitHub用户名

编辑 `script.js` 文件：

```javascript
const GITHUB_USERNAME = 'your-github-username';
```

### 修改个人信息

编辑 `index.html` 文件中的个人信息部分：

```html
<h1 class="text-4xl font-bold...">你的姓名</h1>
<p class="text-gray-600 text-lg">专业 | 年级</p>
<p class="text-gray-500">学校名称</p>
```

## 📄 分支说明

- `master` - 主分支，包含完整功能
- `feature/A-basic-structure` - 分支A，基础结构和排版功能

## 📝 许可证

MIT License

## 🤝 贡献

欢迎提交Issue和Pull Request！

---

⭐ 如果这个项目对你有帮助，请给个Star支持一下！