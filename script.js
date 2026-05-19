const GITHUB_USERNAME = 'zhangmingxuan';
const REPOS_CONTAINER = document.getElementById('repos-container');

const mockRepos = [
    {
        id: 1,
        name: 'AI-Study-Notes',
        full_name: 'zhangmingxuan/AI-Study-Notes',
        description: '人工智能学习笔记，包含机器学习、深度学习等内容',
        html_url: 'https://github.com/zhangmingxuan/AI-Study-Notes',
        stargazers_count: 128,
        forks_count: 34,
        language: 'Python',
        updated_at: '2024-01-15T10:30:00Z'
    },
    {
        id: 2,
        name: 'Campus-Event-App',
        full_name: 'zhangmingxuan/Campus-Event-App',
        description: '校园活动管理应用，支持活动发布、报名、签到等功能',
        html_url: 'https://github.com/zhangmingxuan/Campus-Event-App',
        stargazers_count: 89,
        forks_count: 21,
        language: 'JavaScript',
        updated_at: '2024-01-10T15:45:00Z'
    },
    {
        id: 3,
        name: 'Data-Structures-Algorithms',
        full_name: 'zhangmingxuan/Data-Structures-Algorithms',
        description: '数据结构与算法实现，包含LeetCode刷题记录',
        html_url: 'https://github.com/zhangmingxuan/Data-Structures-Algorithms',
        stargazers_count: 256,
        forks_count: 67,
        language: 'Java',
        updated_at: '2024-01-12T09:20:00Z'
    },
    {
        id: 4,
        name: 'Personal-Blog',
        full_name: 'zhangmingxuan/Personal-Blog',
        description: '个人技术博客，使用Hexo搭建',
        html_url: 'https://github.com/zhangmingxuan/Personal-Blog',
        stargazers_count: 45,
        forks_count: 12,
        language: 'HTML',
        updated_at: '2024-01-08T14:00:00Z'
    },
    {
        id: 5,
        name: 'Stock-Prediction',
        full_name: 'zhangmingxuan/Stock-Prediction',
        description: '股票价格预测模型，基于LSTM神经网络',
        html_url: 'https://github.com/zhangmingxuan/Stock-Prediction',
        stargazers_count: 167,
        forks_count: 45,
        language: 'Python',
        updated_at: '2024-01-14T11:30:00Z'
    },
    {
        id: 6,
        name: 'Todo-List-React',
        full_name: 'zhangmingxuan/Todo-List-React',
        description: 'React待办事项应用，支持任务管理和优先级排序',
        html_url: 'https://github.com/zhangmingxuan/Todo-List-React',
        stargazers_count: 32,
        forks_count: 8,
        language: 'TypeScript',
        updated_at: '2024-01-05T16:20:00Z'
    }
];

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return '今天更新';
    if (days === 1) return '昨天更新';
    if (days < 7) return `${days}天前更新`;
    if (days < 30) return `${Math.floor(days / 7)}周前更新`;
    if (days < 365) return `${Math.floor(days / 30)}个月前更新`;
    return `${Math.floor(days / 365)}年前更新`;
}

function getLanguageColor(language) {
    const colors = {
        'Python': '#3776AB',
        'JavaScript': '#F7DF1E',
        'TypeScript': '#3178C6',
        'Java': '#ED8B00',
        'HTML': '#E34F26',
        'CSS': '#1572B6',
        'C++': '#00599C',
        'Go': '#00ADD8',
        'Rust': '#DEA584',
        'PHP': '#777BB4',
        'Ruby': '#CC342D',
        'Swift': '#FA7343',
        'Kotlin': '#7F52FF',
        'Dart': '#0175C2',
        'Vue': '#42B883',
        'React': '#61DAFB'
    };
    return colors[language] || '#6E7681';
}

function renderRepo(repo) {
    return `
        <a href="${repo.html_url}" target="_blank" class="repo-card flex items-start gap-4 p-4 bg-gray-50 rounded-xl border-l-4 border-gray-300 hover:border-indigo-500">
            <div class="flex-shrink-0 w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                <i class="fab fa-github text-indigo-600"></i>
            </div>
            <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-1">
                    <h3 class="font-semibold text-gray-800 truncate">${repo.name}</h3>
                    ${repo.language ? `<span class="flex items-center gap-1">
                        <span class="w-2 h-2 rounded-full" style="background-color: ${getLanguageColor(repo.language)}"></span>
                        <span class="text-xs text-gray-500">${repo.language}</span>
                    </span>` : ''}
                </div>
                <p class="text-gray-500 text-sm mb-2 line-clamp-2">${repo.description || '暂无描述'}</p>
                <div class="flex items-center gap-4 text-sm text-gray-400">
                    <span class="flex items-center gap-1">
                        <i class="fas fa-star"></i>
                        ${repo.stargazers_count}
                    </span>
                    <span class="flex items-center gap-1">
                        <i class="fas fa-code-branch"></i>
                        ${repo.forks_count}
                    </span>
                    <span>${formatDate(repo.updated_at)}</span>
                </div>
            </div>
        </a>
    `;
}

async function fetchGitHubRepos() {
    try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`);
        
        if (!response.ok) {
            throw new Error(`GitHub API request failed: ${response.status}`);
        }
        
        const repos = await response.json();
        return repos;
    } catch (error) {
        console.warn('Failed to fetch GitHub repos:', error.message);
        console.log('Using mock data instead');
        return mockRepos;
    }
}

async function loadRepos() {
    REPOS_CONTAINER.innerHTML = `
        <div class="text-center py-8 text-gray-400">
            <i class="fas fa-spinner fa-spin text-4xl mb-4"></i>
            <p>正在加载GitHub仓库...</p>
        </div>
    `;

    const repos = await fetchGitHubRepos();
    
    if (repos.length === 0) {
        REPOS_CONTAINER.innerHTML = `
            <div class="text-center py-8 text-gray-400">
                <i class="fas fa-folder-open text-4xl mb-4"></i>
                <p>暂无GitHub仓库</p>
            </div>
        `;
        return;
    }

    REPOS_CONTAINER.innerHTML = repos.map(renderRepo).join('');
}

document.addEventListener('DOMContentLoaded', loadRepos);

function updateAvatar() {
    const avatar = document.getElementById('avatar');
    avatar.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}`;
}

document.addEventListener('DOMContentLoaded', () => {
    loadRepos();
    
    const header = document.querySelector('header');
    header.style.animation = 'float 3s ease-in-out infinite';
});