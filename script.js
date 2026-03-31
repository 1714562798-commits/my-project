// 简历数据结构
let resumeData = {
    personal: {
        name: '',
        gender: '',
        age: '',
        phone: '',
        email: '',
        address: '',
        job意向: '',
        summary: ''
    },
    education: [],
    work: [],
    project: [],
    skills: {
        professionalSkills: '',
        certificates: '',
        languages: '',
        otherSkills: ''
    }
};

// 初始化
function init() {
    loadData();
    bindEvents();
    updatePreview();
}

// 绑定事件
function bindEvents() {
    // 个人信息输入框
    const personalInputs = ['name', 'gender', 'age', 'phone', 'email', 'address', 'job意向', 'summary'];
    personalInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', updatePreview);
        }
    });
    
    // 技能证书输入框
    const skillsInputs = ['professionalSkills', 'certificates', 'languages', 'otherSkills'];
    skillsInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', updatePreview);
        }
    });
    
    // 监听添加/删除操作
    document.addEventListener('click', function(e) {
        if (e.target.closest('button') && (e.target.closest('button').onclick === addEducationItem || 
            e.target.closest('button').onclick === addWorkItem || 
            e.target.closest('button').onclick === addProjectItem ||
            e.target.closest('button').onclick === removeItem)) {
            setTimeout(updatePreview, 100);
        }
    });
    
    // 监听动态添加的输入框
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                mutation.addedNodes.forEach(function(node) {
                    if (node.nodeType === 1) {
                        const inputs = node.querySelectorAll('input, select, textarea');
                        inputs.forEach(input => {
                            input.addEventListener('input', updatePreview);
                        });
                    }
                });
            }
        });
    });
    
    // 观察教育、工作、项目列表
    const lists = ['education-list', 'work-list', 'project-list'];
    lists.forEach(listId => {
        const list = document.getElementById(listId);
        if (list) {
            observer.observe(list, { childList: true, subtree: true });
        }
    });
    
    // 导出PDF按钮
    document.getElementById('exportBtn').addEventListener('click', exportPDF);
    
    // 版本历史按钮
    document.getElementById('historyBtn').addEventListener('click', showHistory);
    
    // 一键优化全简历按钮
    document.getElementById('optimizeAllBtn').addEventListener('click', optimizeAll);
}

// 添加教育经历
function addEducationItem() {
    const educationList = document.getElementById('education-list');
    const newItem = document.createElement('div');
    newItem.className = 'education-item border-l-4 border-primary pl-4 py-3';
    newItem.innerHTML = `
        <div class="space-y-3">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="form-label">学校名称</label>
                    <input type="text" class="form-input" placeholder="例如：北京大学">
                </div>
                <div>
                    <label class="form-label">专业</label>
                    <input type="text" class="form-input" placeholder="例如：计算机科学与技术">
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="form-label">学历</label>
                    <select class="form-input">
                        <option value="">请选择</option>
                        <option value="本科">本科</option>
                        <option value="硕士">硕士</option>
                        <option value="博士">博士</option>
                        <option value="专科">专科</option>
                    </select>
                </div>
                <div>
                    <label class="form-label">毕业时间</label>
                    <input type="month" class="form-input">
                </div>
            </div>
            <div>
                <label class="form-label">主要课程/成就</label>
                <textarea class="form-input h-24" placeholder="例如：数据结构、算法、操作系统、计算机网络等，GPA 3.8/4.0，获得校级奖学金"></textarea>
            </div>
            <button class="btn btn-secondary w-full" onclick="removeItem(this)">
                <i class="fa fa-trash mr-2"></i> 删除
            </button>
        </div>
    `;
    educationList.appendChild(newItem);
    updatePreview();
}

// 添加工作经历
function addWorkItem() {
    const workList = document.getElementById('work-list');
    const newItem = document.createElement('div');
    newItem.className = 'work-item border-l-4 border-primary pl-4 py-3';
    newItem.innerHTML = `
        <div class="space-y-3">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="form-label">公司名称</label>
                    <input type="text" class="form-input" placeholder="例如：腾讯科技有限公司">
                </div>
                <div>
                    <label class="form-label">职位</label>
                    <input type="text" class="form-input" placeholder="例如：前端开发实习生">
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="form-label">开始时间</label>
                    <input type="month" class="form-input">
                </div>
                <div>
                    <label class="form-label">结束时间</label>
                    <input type="month" class="form-input">
                </div>
            </div>
            <div>
                <label class="form-label">工作内容/成就</label>
                <textarea class="form-input h-32" placeholder="例如：负责公司官网的前端开发和维护，使用React框架实现了多个功能模块，优化了页面加载速度，提升了用户体验..."></textarea>
            </div>
            <button class="btn btn-secondary w-full" onclick="removeItem(this)">
                <i class="fa fa-trash mr-2"></i> 删除
            </button>
        </div>
    `;
    workList.appendChild(newItem);
    updatePreview();
}

// 添加项目经历
function addProjectItem() {
    const projectList = document.getElementById('project-list');
    const newItem = document.createElement('div');
    newItem.className = 'project-item border-l-4 border-primary pl-4 py-3';
    newItem.innerHTML = `
        <div class="space-y-3">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="form-label">项目名称</label>
                    <input type="text" class="form-input" placeholder="例如：个人博客系统">
                </div>
                <div>
                    <label class="form-label">技术栈</label>
                    <input type="text" class="form-input" placeholder="例如：React、Node.js、MongoDB">
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="form-label">开始时间</label>
                    <input type="month" class="form-input">
                </div>
                <div>
                    <label class="form-label">结束时间</label>
                    <input type="month" class="form-input">
                </div>
            </div>
            <div>
                <label class="form-label">项目描述</label>
                <textarea class="form-input h-24" placeholder="例如：一个基于React和Node.js的个人博客系统，支持文章发布、评论、标签管理等功能..."></textarea>
            </div>
            <div>
                <label class="form-label">项目成果</label>
                <textarea class="form-input h-24" placeholder="例如：完成了整个系统的前端和后端开发，部署到云服务器，获得了1000+访问量..."></textarea>
            </div>
            <button class="btn btn-secondary w-full" onclick="removeItem(this)">
                <i class="fa fa-trash mr-2"></i> 删除
            </button>
        </div>
    `;
    projectList.appendChild(newItem);
    updatePreview();
}

// 删除项目
function removeItem(button) {
    const item = button.closest('.education-item, .work-item, .project-item');
    if (item) {
        item.remove();
        updatePreview();
    }
}

// 保存个人信息
function savePersonalData() {
    resumeData.personal = {
        name: document.getElementById('name').value,
        gender: document.getElementById('gender').value,
        age: document.getElementById('age').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        job意向: document.getElementById('job意向').value,
        summary: document.getElementById('summary').value
    };
}

// 保存教育经历
function saveEducationData() {
    const educationItems = document.querySelectorAll('.education-item');
    resumeData.education = [];
    
    educationItems.forEach(item => {
        const inputs = item.querySelectorAll('input, select, textarea');
        resumeData.education.push({
            school: inputs[0].value,
            major: inputs[1].value,
            degree: inputs[2].value,
            startDate: inputs[3].value,
            endDate: inputs[3].value, // 新结构只有一个日期输入
            courses: inputs[4].value
        });
    });
}

// 保存工作经历
function saveWorkData() {
    const workItems = document.querySelectorAll('.work-item');
    resumeData.work = [];
    
    workItems.forEach(item => {
        const inputs = item.querySelectorAll('input, textarea');
        resumeData.work.push({
            company: inputs[0].value,
            position: inputs[1].value,
            type: '', // 新结构没有类型选择
            startDate: inputs[2].value,
            endDate: inputs[3].value,
            content: inputs[4].value
        });
    });
}

// 保存项目经历
function saveProjectData() {
    const projectItems = document.querySelectorAll('.project-item');
    resumeData.project = [];
    
    projectItems.forEach(item => {
        const inputs = item.querySelectorAll('input, textarea');
        resumeData.project.push({
            name: inputs[0].value,
            role: '', // 新结构没有角色输入
            techStack: inputs[1].value,
            startDate: inputs[2].value,
            endDate: inputs[3].value,
            description: inputs[4].value,
            achievements: inputs[5].value
        });
    });
}

// 保存技能证书
function saveSkillsData() {
    resumeData.skills = {
        professionalSkills: document.getElementById('professionalSkills').value,
        certificates: document.getElementById('certificates').value,
        languages: document.getElementById('languages').value,
        otherSkills: document.getElementById('otherSkills').value
    };
}

// 保存所有数据
function saveAllData() {
    savePersonalData();
    saveEducationData();
    saveWorkData();
    saveProjectData();
    saveSkillsData();
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
}

// 加载数据
function loadData() {
    const savedData = localStorage.getItem('resumeData');
    if (savedData) {
        resumeData = JSON.parse(savedData);
        loadDataToForm();
    }
}

// 加载数据到表单
function loadDataToForm() {
    // 加载个人信息
    document.getElementById('name').value = resumeData.personal.name || '';
    document.getElementById('gender').value = resumeData.personal.gender || '';
    document.getElementById('age').value = resumeData.personal.age || '';
    document.getElementById('phone').value = resumeData.personal.phone || '';
    document.getElementById('email').value = resumeData.personal.email || '';
    document.getElementById('address').value = resumeData.personal.address || '';
    document.getElementById('job意向').value = resumeData.personal.job意向 || '';
    document.getElementById('summary').value = resumeData.personal.summary || '';
    
    // 加载技能证书
    document.getElementById('professionalSkills').value = resumeData.skills.professionalSkills || '';
    document.getElementById('certificates').value = resumeData.skills.certificates || '';
    document.getElementById('languages').value = resumeData.skills.languages || '';
    document.getElementById('otherSkills').value = resumeData.skills.otherSkills || '';
    
    // 加载教育经历
    const educationList = document.getElementById('education-list');
    educationList.innerHTML = '';
    resumeData.education.forEach(edu => {
        const newItem = document.createElement('div');
        newItem.className = 'education-item border-l-4 border-primary pl-4 py-3';
        newItem.innerHTML = `
            <div class="space-y-3">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="form-label">学校名称</label>
                        <input type="text" class="form-input" value="${edu.school || ''}" placeholder="例如：北京大学">
                    </div>
                    <div>
                        <label class="form-label">专业</label>
                        <input type="text" class="form-input" value="${edu.major || ''}" placeholder="例如：计算机科学与技术">
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="form-label">学历</label>
                        <select class="form-input">
                            <option value="">请选择</option>
                            <option value="本科" ${edu.degree === '本科' ? 'selected' : ''}>本科</option>
                            <option value="硕士" ${edu.degree === '硕士' ? 'selected' : ''}>硕士</option>
                            <option value="博士" ${edu.degree === '博士' ? 'selected' : ''}>博士</option>
                            <option value="专科" ${edu.degree === '专科' ? 'selected' : ''}>专科</option>
                        </select>
                    </div>
                    <div>
                        <label class="form-label">毕业时间</label>
                        <input type="month" class="form-input" value="${edu.endDate || ''}">
                    </div>
                </div>
                <div>
                    <label class="form-label">主要课程/成就</label>
                    <textarea class="form-input h-24" placeholder="例如：数据结构、算法、操作系统、计算机网络等，GPA 3.8/4.0，获得校级奖学金">${edu.courses || ''}</textarea>
                </div>
                <button class="btn btn-secondary w-full" onclick="removeItem(this)">
                    <i class="fa fa-trash mr-2"></i> 删除
                </button>
            </div>
        `;
        educationList.appendChild(newItem);
    });
    
    // 加载工作经历
    const workList = document.getElementById('work-list');
    workList.innerHTML = '';
    resumeData.work.forEach(work => {
        const newItem = document.createElement('div');
        newItem.className = 'work-item border-l-4 border-primary pl-4 py-3';
        newItem.innerHTML = `
            <div class="space-y-3">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="form-label">公司名称</label>
                        <input type="text" class="form-input" value="${work.company || ''}" placeholder="例如：腾讯科技有限公司">
                    </div>
                    <div>
                        <label class="form-label">职位</label>
                        <input type="text" class="form-input" value="${work.position || ''}" placeholder="例如：前端开发实习生">
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="form-label">开始时间</label>
                        <input type="month" class="form-input" value="${work.startDate || ''}">
                    </div>
                    <div>
                        <label class="form-label">结束时间</label>
                        <input type="month" class="form-input" value="${work.endDate || ''}">
                    </div>
                </div>
                <div>
                    <label class="form-label">工作内容/成就</label>
                    <textarea class="form-input h-32" placeholder="例如：负责公司官网的前端开发和维护，使用React框架实现了多个功能模块，优化了页面加载速度，提升了用户体验...">${work.content || ''}</textarea>
                </div>
                <button class="btn btn-secondary w-full" onclick="removeItem(this)">
                    <i class="fa fa-trash mr-2"></i> 删除
                </button>
            </div>
        `;
        workList.appendChild(newItem);
    });
    
    // 加载项目经历
    const projectList = document.getElementById('project-list');
    projectList.innerHTML = '';
    resumeData.project.forEach(project => {
        const newItem = document.createElement('div');
        newItem.className = 'project-item border-l-4 border-primary pl-4 py-3';
        newItem.innerHTML = `
            <div class="space-y-3">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="form-label">项目名称</label>
                        <input type="text" class="form-input" value="${project.name || ''}" placeholder="例如：个人博客系统">
                    </div>
                    <div>
                        <label class="form-label">技术栈</label>
                        <input type="text" class="form-input" value="${project.techStack || ''}" placeholder="例如：React、Node.js、MongoDB">
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="form-label">开始时间</label>
                        <input type="month" class="form-input" value="${project.startDate || ''}">
                    </div>
                    <div>
                        <label class="form-label">结束时间</label>
                        <input type="month" class="form-input" value="${project.endDate || ''}">
                    </div>
                </div>
                <div>
                    <label class="form-label">项目描述</label>
                    <textarea class="form-input h-24" placeholder="例如：一个基于React和Node.js的个人博客系统，支持文章发布、评论、标签管理等功能...">${project.description || ''}</textarea>
                </div>
                <div>
                    <label class="form-label">项目成果</label>
                    <textarea class="form-input h-24" placeholder="例如：完成了整个系统的前端和后端开发，部署到云服务器，获得了1000+访问量...">${project.achievements || ''}</textarea>
                </div>
                <button class="btn btn-secondary w-full" onclick="removeItem(this)">
                    <i class="fa fa-trash mr-2"></i> 删除
                </button>
            </div>
        `;
        projectList.appendChild(newItem);
    });
}

// 更新预览
function updatePreview() {
    saveAllData();
    const preview = document.getElementById('resumePreview');
    preview.innerHTML = generateResumeHTML();
}

// 生成简历HTML
function generateResumeHTML() {
    let html = `
        <div class="text-center mb-6">
            <h1 class="text-2xl font-bold">${resumeData.personal.name || '姓名'}</h1>
            <p class="text-gray-600 mt-2">${resumeData.personal.job意向 || '求职意向'}</p>
            <div class="mt-3 text-sm text-gray-600">
                <p>${resumeData.personal.gender || ''} | ${resumeData.personal.age || ''}岁 | ${resumeData.personal.address || ''}</p>
                <p>${resumeData.personal.phone || ''} | ${resumeData.personal.email || ''}</p>
            </div>
        </div>
    `;
    
    // 个人简介
    if (resumeData.personal.summary) {
        html += `
            <div class="resume-section">
                <h2 class="resume-section-title">个人简介</h2>
                <p class="text-gray-700">${resumeData.personal.summary}</p>
            </div>
        `;
    }
    
    // 教育经历
    if (resumeData.education.length > 0) {
        html += `
            <div class="resume-section">
                <h2 class="resume-section-title">教育经历</h2>
        `;
        resumeData.education.forEach(edu => {
            if (edu.school) {
                html += `
                    <div class="mb-3">
                        <div class="flex justify-between">
                            <h3 class="font-medium">${edu.school}</h3>
                            <span class="text-gray-600 text-sm">${edu.endDate || ''}</span>
                        </div>
                        <div class="text-gray-600 text-sm">${edu.major || ''} | ${edu.degree || ''}</div>
                        ${edu.courses ? `<p class="mt-1 text-gray-700 text-sm">${edu.courses}</p>` : ''}
                    </div>
                `;
            }
        });
        html += `</div>`;
    }
    
    // 工作/实习经历
    if (resumeData.work.length > 0) {
        html += `
            <div class="resume-section">
                <h2 class="resume-section-title">工作/实习经历</h2>
        `;
        resumeData.work.forEach(work => {
            if (work.company) {
                html += `
                    <div class="mb-3">
                        <div class="flex justify-between">
                            <h3 class="font-medium">${work.position || ''} | ${work.company}</h3>
                            <span class="text-gray-600 text-sm">${work.startDate || ''} - ${work.endDate || ''}</span>
                        </div>
                        ${work.content ? `<p class="mt-1 text-gray-700 text-sm">${work.content}</p>` : ''}
                    </div>
                `;
            }
        });
        html += `</div>`;
    }
    
    // 项目经历
    if (resumeData.project.length > 0) {
        html += `
            <div class="resume-section">
                <h2 class="resume-section-title">项目经历</h2>
        `;
        resumeData.project.forEach(project => {
            if (project.name) {
                html += `
                    <div class="mb-3">
                        <div class="flex justify-between">
                            <h3 class="font-medium">${project.name}</h3>
                            <span class="text-gray-600 text-sm">${project.startDate || ''} - ${project.endDate || ''}</span>
                        </div>
                        ${project.techStack ? `<div class="text-gray-600 text-sm">技术栈：${project.techStack}</div>` : ''}
                        ${project.description ? `<p class="mt-1 text-gray-700 text-sm">${project.description}</p>` : ''}
                        ${project.achievements ? `<p class="mt-1 text-gray-700 text-sm font-medium">成果：${project.achievements}</p>` : ''}
                    </div>
                `;
            }
        });
        html += `</div>`;
    }
    
    // 技能证书
    if (resumeData.skills.professionalSkills || resumeData.skills.certificates || resumeData.skills.languages || resumeData.skills.otherSkills) {
        html += `
            <div class="resume-section">
                <h2 class="resume-section-title">技能证书</h2>
        `;
        if (resumeData.skills.professionalSkills) {
            html += `<div class="mb-2"><span class="font-medium">专业技能：</span><span class="text-gray-700">${resumeData.skills.professionalSkills}</span></div>`;
        }
        if (resumeData.skills.certificates) {
            html += `<div class="mb-2"><span class="font-medium">证书：</span><span class="text-gray-700">${resumeData.skills.certificates}</span></div>`;
        }
        if (resumeData.skills.languages) {
            html += `<div class="mb-2"><span class="font-medium">语言能力：</span><span class="text-gray-700">${resumeData.skills.languages}</span></div>`;
        }
        if (resumeData.skills.otherSkills) {
            html += `<div class="mb-2"><span class="font-medium">其他技能：</span><span class="text-gray-700">${resumeData.skills.otherSkills}</span></div>`;
        }
        html += `</div>`;
    }
    
    return html;
}

// 导出PDF - 使用浏览器原生打印功能
function exportPDF() {
    // 保存当前状态
    const originalTitle = document.title;
    
    // 设置打印标题
    document.title = '简历';
    
    // 调用浏览器打印功能
    window.print();
    
    // 恢复原始标题
    setTimeout(() => {
        document.title = originalTitle;
    }, 100);
}

// 显示版本历史
function showHistory() {
    document.getElementById('historyModal').classList.remove('hidden');
}

// 关闭版本历史
function closeHistory() {
    document.getElementById('historyModal').classList.add('hidden');
}

// AI优化核心函数
function optimizeText(text, type) {
    if (!text) return text;
    
    // 1. 修正错别字
    const typos = {
        '机率': '概率',
        '部份': '部分',
        '身分': '身份',
        '座落': '坐落',
        '再接再励': '再接再厉',
        '渡过难关': '度过难关',
        '走头无路': '走投无路',
        '出奇不意': '出其不意',
        '谈笑风声': '谈笑风生',
        '人情事故': '人情世故'
    };
    
    let optimizedText = text;
    for (const [wrong, correct] of Object.entries(typos)) {
        optimizedText = optimizedText.replace(new RegExp(wrong, 'g'), correct);
    }
    
    // 2. 语言优化 - 口语化转专业表达
    const colloquialToProfessional = {
        '做了': '完成',
        '做过': '曾负责',
        '搞': '开发',
        '弄': '实现',
        '改': '优化',
        '修': '修复',
        '学了': '掌握',
        '用了': '使用',
        '玩过': '熟悉',
        '试过': '尝试',
        '加了': '新增',
        '减了': '精简',
        '快了': '提升',
        '好了': '改进',
        '写了': '编写',
        '读了': '学习',
        '看了': '研究',
        '听了': '了解',
        '说了': '沟通',
        '做的': '完成的',
        '搞的': '开发的',
        '弄的': '实现的',
        '改的': '优化的',
        '修的': '修复的',
        '学的': '掌握的',
        '用的': '使用的',
        '玩的': '熟悉的',
        '试的': '尝试的',
        '加的': '新增的',
        '减的': '精简的',
        '快的': '提升的',
        '好的': '改进的',
        '写的': '编写的',
        '读的': '学习的',
        '看的': '研究的',
        '听的': '了解的',
        '说的': '沟通的'
    };
    
    for (const [colloquial, professional] of Object.entries(colloquialToProfessional)) {
        optimizedText = optimizedText.replace(new RegExp(colloquial, 'g'), professional);
    }
    
    // 3. 结构优化 - STAR法则（仅适用于工作/项目经历）
    if (type === 'work' || type === 'project') {
        // 提取关键信息
        const sentences = optimizedText.split('。').filter(s => s.trim());
        let situation = '';
        let task = '';
        let action = '';
        let result = '';
        
        // 简单的STAR法则重构
        sentences.forEach(sentence => {
            if (sentence.includes('负责') || sentence.includes('担任') || sentence.includes('职责')) {
                task += sentence + '。';
            } else if (sentence.includes('实现') || sentence.includes('开发') || sentence.includes('优化') || sentence.includes('修复')) {
                action += sentence + '。';
            } else if (sentence.includes('提升') || sentence.includes('增长') || sentence.includes('减少') || sentence.includes('节省') || sentence.includes('获得')) {
                result += sentence + '。';
            } else {
                situation += sentence + '。';
            }
        });
        
        // 重新组织
        let starText = '';
        if (situation) starText += situation + ' ';
        if (task) starText += task + ' ';
        if (action) starText += action + ' ';
        if (result) starText += result;
        
        if (starText) {
            optimizedText = starText.trim();
        }
    }
    
    // 4. 格式优化
    optimizedText = optimizedText
        .replace(/\s+/g, ' ') // 多个空格替换为单个空格
        .trim() // 去除首尾空格
        .replace(/([。！？])\s+/g, '$1 ') // 标点后加空格
        .replace(/\s+([。！？])/g, '$1'); // 标点前的空格去除
    
    return optimizedText;
}

// 一键优化全简历
function optimizeAll() {
    // 1. 优化个人信息
    document.getElementById('summary').value = optimizeText(document.getElementById('summary').value, 'personal');
    
    // 2. 优化教育经历
    const educationItems = document.querySelectorAll('.education-item');
    educationItems.forEach(item => {
        const coursesTextarea = item.querySelector('textarea');
        if (coursesTextarea) {
            coursesTextarea.value = optimizeText(coursesTextarea.value, 'education');
        }
    });
    
    // 3. 优化工作经历
    const workItems = document.querySelectorAll('.work-item');
    workItems.forEach(item => {
        const contentTextarea = item.querySelector('textarea');
        if (contentTextarea) {
            contentTextarea.value = optimizeText(contentTextarea.value, 'work');
        }
    });
    
    // 4. 优化项目经历
    const projectItems = document.querySelectorAll('.project-item');
    projectItems.forEach(item => {
        const descriptionTextarea = item.querySelectorAll('textarea')[0];
        const achievementsTextarea = item.querySelectorAll('textarea')[1];
        if (descriptionTextarea) {
            descriptionTextarea.value = optimizeText(descriptionTextarea.value, 'project');
        }
        if (achievementsTextarea) {
            achievementsTextarea.value = optimizeText(achievementsTextarea.value, 'project');
        }
    });
    
    // 5. 优化技能证书
    const skillsInputs = ['professionalSkills', 'certificates', 'languages', 'otherSkills'];
    skillsInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.value = optimizeText(element.value, 'skills');
        }
    });
    
    // 更新预览
    updatePreview();
    
    // 提示用户
    alert('已完成优化，所有内容均基于您的原文修改，无新增虚构内容');
}

// 初始化
init();