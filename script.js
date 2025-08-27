const studentMap = {
  'mayan-an': { name: '马雅南', englishName: 'Nancy', grade: '五年级', time: '' },
  'maboxuan': { name: '马伯烜', englishName: 'Bowen', grade: '五年级', time: '' },
  'zhouyushan': { name: '周钰珊', englishName: 'Chloe', grade: '五年级', time: '' },
  'tanchuanxi': { name: '谭传熙', englishName: 'Timi', grade: '五年级', time: '' },
  'huangjingxun': { name: '黄靖勋', englishName: 'Adam', grade: '五年级', time: '' },
  'zhaozhiao': { name: '赵芝骜', englishName: 'Neo', grade: '五年级', time: '' },
  'fanyichen': { name: '范以晨', englishName: 'EliseFan', grade: '五年级', time: '' },
  'wangbolin': { name: '王柏霖', englishName: 'Edwin Bailin WANG', grade: '五年级', time: '' },
  'zhangxize': { name: '张兮泽', englishName: 'Nolan', grade: '五年级', time: '' },
  'anhao': { name: '安好', englishName: 'Marcus', grade: '五年级', time: '' },
  'luojunxi': { name: '罗骏熙', englishName: 'Louis', grade: '五年级', time: '' },
  'zhuyunlin': { name: '朱韵霖', englishName: 'Aiia', grade: '五年级', time: '' },
  'hongjingxi': { name: '洪竟琋', englishName: 'JT', grade: '五年级', time: '' },
  'wangyueqian': { name: '王阅芊', englishName: 'Claire', grade: '五年级', time: '' },
  'wangyueming': { name: '王阅茗', englishName: 'Cathy', grade: '五年级', time: '' },
  'wutong': { name: '吴潼', englishName: 'Mia', grade: '五年级', time: '' }
};

AV.init({
  appId: "dG7MWAfgyaV3z3FcFmkx32VA-MdYXbMMI",
  appKey: "YeIRZwRucg1yexAkjTKQ9N2W",
  serverURL: "https://dg7mwafg.api.lncldglobal.com"
});

document.addEventListener('DOMContentLoaded', () => {
  const studentList = document.getElementById('student-list');
  const studentListContainer = document.querySelector('.student-list-container');
  const meetingRecordContainer = document.querySelector('.meeting-record-container');
  const recordTitle = document.getElementById('record-title');
  const backToListBtn = document.getElementById('back-to-list');
  const meetingForm = document.getElementById('meeting-form');
  const studentNameInput = document.getElementById('studentName');
  const gradeInput = document.getElementById('grade');
  const meetingTimeInput = document.getElementById('meetingTime');
  const recordTimeInput = document.getElementById('recordTime');
  const discussionInput = document.getElementById('discussion');
  const saveRecordBtn = document.getElementById('save-record');
  const resetFormBtn = document.getElementById('reset-form');
  const searchInput = document.getElementById('search-input');
  const messageContainer = document.getElementById('message-container');
  const historyList = document.getElementById('history-list');

  let currentStudentId = null;
  let allStudentCards = [];

  function showMessage(message, type = 'success') {
    messageContainer.innerHTML = '';
    const messageEl = document.createElement('div');
    messageEl.className = `${type}-message`;
    messageEl.innerHTML = `
      <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
      ${message}
    `;
    messageContainer.appendChild(messageEl);
    
    setTimeout(() => {
      messageEl.remove();
    }, 5000);
  }



  function getInitials(name) {
    return name.charAt(0);
  }

  function getGradeColor(grade) {
    const colors = {
      '五年级': '#8b5cf6',
      '六年级': '#10b981',
      '七年级': '#f59e0b',
    };
    return colors[grade] || '#6366f1';
  }

  function showStudentList() {
    studentListContainer.style.display = 'block';
    meetingRecordContainer.style.display = 'none';
    studentListContainer.classList.add('fade-in');
  }

  function showMeetingRecord(studentId) {
    currentStudentId = studentId;
    const studentInfo = studentMap[studentId];
    recordTitle.textContent = `${studentInfo.name}${studentInfo.englishName ? ` (${studentInfo.englishName})` : ''}`;
    studentNameInput.value = `${studentInfo.name}${studentInfo.englishName ? ` (${studentInfo.englishName})` : ''}`;
    gradeInput.value = studentInfo.grade;
    meetingTimeInput.value = studentInfo.time;
    recordTimeInput.value = dayjs().format('YYYY-MM-DD HH:mm:ss');
    discussionInput.value = '';
    studentListContainer.style.display = 'none';
    meetingRecordContainer.style.display = 'block';
    meetingRecordContainer.classList.add('fade-in');
    messageContainer.innerHTML = '';
    renderHistory(studentId);
  }

  function createStudentCard(studentId, studentInfo) {
    const li = document.createElement('li');
    li.className = 'student-card';
    li.dataset.studentId = studentId;
    li.dataset.name = studentInfo.name.toLowerCase();
    li.dataset.englishName = studentInfo.englishName ? studentInfo.englishName.toLowerCase() : '';
    li.dataset.grade = studentInfo.grade.toLowerCase();
    
    li.innerHTML = `
      <div class="student-info">
        <div class="student-avatar" style="background: linear-gradient(135deg, ${getGradeColor(studentInfo.grade)}, ${getGradeColor(studentInfo.grade)}dd)">
          ${getInitials(studentInfo.name)}
        </div>
        <div class="student-details">
          <h3>${studentInfo.name}${studentInfo.englishName ? ` (${studentInfo.englishName})` : ''}</h3>
          <span class="student-grade" style="background-color: ${getGradeColor(studentInfo.grade)}20; color: ${getGradeColor(studentInfo.grade)}">${studentInfo.grade}</span>
          <div class="student-time">
            <i class="fas fa-clock"></i>
            ${studentInfo.time}
          </div>
        </div>
      </div>
    `;
    
    li.addEventListener('click', () => showMeetingRecord(studentId));
    return li;
  }

  function renderStudentList() {
    studentList.innerHTML = '';
    allStudentCards = [];
    
    const sortedStudentIds = Object.keys(studentMap).sort((a, b) => {
        const timeA = parseMeetingTime(studentMap[a].time);
        const timeB = parseMeetingTime(studentMap[b].time);

        if (timeA.day !== timeB.day) {
            return timeA.day - timeB.day;
        }
        if (timeA.hour !== timeB.hour) {
            return timeA.hour - timeB.hour;
        }
        return timeA.minute - timeB.minute;
    });

    sortedStudentIds.forEach(studentId => {
      const card = createStudentCard(studentId, studentMap[studentId]);
      allStudentCards.push(card);
      studentList.appendChild(card);
    });
  }

  function parseMeetingTime(timeStr) {
    if (!timeStr) {
        return { day: Infinity, hour: Infinity, minute: Infinity };
    }
    const dayMatch = timeStr.match(/(\d+)日/);
    const timeMatch = timeStr.match(/(上午|下午)(\d+):(\d+)/);

    if (!dayMatch || !timeMatch) {
        return { day: Infinity, hour: Infinity, minute: Infinity };
    }

    const day = parseInt(dayMatch[1], 10);
    let hour = parseInt(timeMatch[2], 10);
    const minute = parseInt(timeMatch[3], 10);
    const period = timeMatch[1];

    if (period === '下午' && hour !== 12) {
        hour += 12;
    }
    if (period === '上午' && hour === 12) { // 12 AM is 0
        hour = 0;
    }

    return { day, hour, minute };
  }

  async function renderHistory(studentId) {
    historyList.innerHTML = '<li>Loading history...</li>';
    const MeetingRecord = AV.Object.extend('MeetingRecord');
    const query = new AV.Query(MeetingRecord);
    query.equalTo('studentId', studentId);
    query.descending('createdAt');
    try {
      const records = await query.find();
      historyList.innerHTML = '';
      if (records.length === 0) {
        historyList.innerHTML = '<li>No history found.</li>';
        return;
      }
      records.forEach(record => {
        const li = document.createElement('li');
        li.className = 'history-item';
        const discussion = record.get('discussion');
        const createdAt = dayjs(record.createdAt).format('YYYY-MM-DD HH:mm:ss');
        li.innerHTML = `
          <div class="history-meta">${createdAt}</div>
          <p>${discussion.replace(/\n/g, '<br>')}</p>
        `;
        historyList.appendChild(li);
      });
    } catch (error) {
      console.error('Error fetching history:', error);
      historyList.innerHTML = '<li>Error loading history.</li>';
    }
  }

  function filterStudents() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    allStudentCards.forEach(card => {
      const name = card.dataset.name;
      const englishName = card.dataset.englishName;
      const grade = card.dataset.grade;
      const isVisible = !searchTerm || name.includes(searchTerm) || englishName.includes(searchTerm) || grade.includes(searchTerm);
      card.style.display = isVisible ? 'block' : 'none';
    });
  }

  // Initialize
  renderStudentList();

  // Event listeners
  searchInput.addEventListener('input', filterStudents);
  
  backToListBtn.addEventListener('click', showStudentList);

  discussionInput.addEventListener('input', () => {
    if (currentStudentId) {
      localStorage.setItem(`discussion_${currentStudentId}`, discussionInput.value);
    }
  });

  resetFormBtn.addEventListener('click', () => {
    if (confirm('确定要重置表单吗？未保存的内容将丢失。\\n(Are you sure you want to reset the form? Unsaved content will be lost.)')) {
      discussionInput.value = '';
      recordTimeInput.value = dayjs().format('YYYY-MM-DD HH:mm:ss');
      if (currentStudentId) {
        localStorage.removeItem(`discussion_${currentStudentId}`);
      }
      showMessage('表单已重置 (Form has been reset)', 'success');
    }
  });

  meetingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (!discussionInput.value.trim()) {
      showMessage('请输入讨论内容', 'error');
      discussionInput.focus();
      return;
    }

    if (discussionInput.value.trim().length < 10) {
      showMessage('讨论内容至少需要10个字符', 'error');
      discussionInput.focus();
      return;
    }

    saveRecordBtn.disabled = true;
    saveRecordBtn.classList.add('loading');
    const originalText = saveRecordBtn.innerHTML;
    saveRecordBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 保存中...';

    try {
      const MeetingRecord = AV.Object.extend('meetingRecord');
      const meetingRecord = new MeetingRecord();
      meetingRecord.set('studentId', currentStudentId);
      meetingRecord.set('studentName', studentNameInput.value);
      meetingRecord.set('grade', gradeInput.value);
      meetingRecord.set('meetingTime', meetingTimeInput.value);
      meetingRecord.set('recordTime', recordTimeInput.value);
      meetingRecord.set('discussion', discussionInput.value.trim());
      
      await meetingRecord.save();
      
      showMessage('会议记录保存成功！您可以继续编辑或返回学生列表。\\n(Meeting record saved successfully! You can continue editing or return to the student list.)', 'success');
      
      // Clear local storage after successful save
      if (currentStudentId) {
        localStorage.removeItem(`discussion_${currentStudentId}`);
      }
      
    } catch (error) {
      console.error('保存失败:', error);
      showMessage('保存失败，请检查网络连接后重试\\n(Save failed, please check your network connection and try again)', 'error');
    } finally {
      saveRecordBtn.disabled = false;
      saveRecordBtn.classList.remove('loading');
      saveRecordBtn.innerHTML = originalText;
    }
  });

  // Auto-save functionality
  let autoSaveTimeout;
  discussionInput.addEventListener('input', () => {
    clearTimeout(autoSaveTimeout);
    autoSaveTimeout = setTimeout(() => {
      if (currentStudentId && discussionInput.value.trim()) {
        localStorage.setItem(`discussion_${currentStudentId}`, discussionInput.value);
      }
    }, 1000);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key === 's' && meetingRecordContainer.style.display !== 'none') {
        e.preventDefault();
        meetingForm.dispatchEvent(new Event('submit'));
      }
      if (e.key === 'Escape') {
        if (meetingRecordContainer.style.display !== 'none') {
          showStudentList();
        }
      }
    }
  });
  saveRecordBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    if (!currentStudentId) return;

    const discussion = discussionInput.value.trim();
    if (discussion === '') {
      showMessage('Discussion content cannot be empty.', 'error');
      return;
    }

    const MeetingRecord = AV.Object.extend('MeetingRecord');
    const record = new MeetingRecord();
    record.set('studentId', currentStudentId);
    record.set('discussion', discussion);
    record.set('recordTime', new Date());

    try {
      await record.save();
      showMessage('Record saved successfully!', 'success');
      discussionInput.value = '';
      renderHistory(currentStudentId);
    } catch (error) {
      console.error('Error saving record:', error);
      showMessage('Failed to save record. Please try again.', 'error');
    }
  });

  resetFormBtn.addEventListener('click', () => {
    discussionInput.value = '';
  });

  discussionInput.addEventListener('input', () => {
  });

  searchInput.addEventListener('input', filterStudents);

  renderStudentList();
});