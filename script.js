// 显示今日日期
function displayCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    const now = new Date();
    
    // 格式化日期
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const weekday = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][now.getDay()];
    
    const formattedDate = `${year}年${month}月${day}日 ${weekday}`;
    dateElement.textContent = formattedDate;
}

// 页面加载时显示日期
window.addEventListener('load', displayCurrentDate);

// 按钮点击事件
document.addEventListener('DOMContentLoaded', function() {
    // 发起申请按钮
    const applyBtn = document.querySelector('.primary-btn');
    applyBtn.addEventListener('click', function() {
        alert('正在跳转到申请页面...');
        // 这里可以添加跳转到申请页面的逻辑
    });
    
    // 现在用车按钮
    const useNowBtn = document.querySelector('.secondary-btn');
    useNowBtn.addEventListener('click', function() {
        alert('正在跳转到现在用车页面...');
        // 这里可以添加跳转到现在用车页面的逻辑
    });
    
    // 记录链接点击事件
    const recordLinks = document.querySelectorAll('.record-link');
    recordLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const text = this.querySelector('span:nth-child(2)').textContent;
            alert(`正在跳转到${text}页面...`);
            // 这里可以添加跳转到对应记录页面的逻辑
        });
    });
});