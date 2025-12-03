// ===== DOM Elements =====
const loginPage = document.getElementById('login-page');
const mainPage = document.getElementById('main-page');
const loginForm = document.getElementById('login-form');
const errorMessage = document.getElementById('error-message');
const logoutBtn = document.getElementById('logout-btn');

const paymentPage = document.getElementById('payment-page');
const historyPage = document.getElementById('history-page');
const menuItems = document.querySelectorAll('.menu-item');

const historyList = document.getElementById('history-list');

// Student Selection
const mainStudentSelect = document.getElementById('main-student-select');
const selectedStudentInfo = document.getElementById('selected-student-info');
const selectedStudentName = document.getElementById('selected-student-name');
const paymentItemsSection = document.getElementById('payment-items-section');

// Payment Items
const addItemBtn = document.getElementById('add-item-btn');
const paymentItemList = document.getElementById('payment-item-list');
const emptyItemState = document.getElementById('empty-item-state');
const paymentSummary = document.getElementById('payment-summary');
const totalAmountEl = document.getElementById('total-amount');
const proceedPaymentBtn = document.getElementById('proceed-payment-btn');

// Add Item Modal
const addItemModal = document.getElementById('add-item-modal');
const addItemModalClose = document.getElementById('add-item-modal-close');
const addItemModalCancel = document.getElementById('add-item-modal-cancel');
const addItemModalConfirm = document.getElementById('add-item-modal-confirm');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPreset = document.getElementById('tab-preset');
const tabCustom = document.getElementById('tab-custom');
const presetCategory = document.getElementById('preset-category');
const presetItem = document.getElementById('preset-item');
const presetPriceDisplay = document.getElementById('preset-price-display');
const presetPriceValue = document.getElementById('preset-price-value');
const customItemTitle = document.getElementById('custom-item-title');
const customItemPrice = document.getElementById('custom-item-price');

// Payment Modal
const paymentModal = document.getElementById('payment-modal');
const modalClose = document.getElementById('modal-close');
const modalCancel = document.getElementById('modal-cancel');
const modalConfirm = document.getElementById('modal-confirm');
const confirmStudent = document.getElementById('confirm-student');
const confirmItemList = document.getElementById('confirm-item-list');
const confirmTotal = document.getElementById('confirm-total');
const cardInfo = document.getElementById('card-info');
const icCardInfo = document.getElementById('ic-card-info');
const cardNumber = document.getElementById('card-number');
const cardExpiry = document.getElementById('card-expiry');
const cardCvc = document.getElementById('card-cvc');
const paymentMethods = document.querySelectorAll('input[name="payment-method"]');
const paymentMethodLabels = document.querySelectorAll('.payment-method');

// Processing Modal
const processingModal = document.getElementById('processing-modal');
const processingText = document.getElementById('processing-text');

const clearHistoryBtn = document.getElementById('clear-history-btn');
const toast = document.getElementById('toast');

// ===== State =====
let selectedStudent = null;
let paymentItems = [];
let currentTab = 'preset';
let currentPaymentMethod = 'ic';
let paymentHistory = JSON.parse(localStorage.getItem('paymentHistory')) || [];

// ===== Utility Functions =====
function formatPrice(price) {
    return price.toLocaleString('ko-KR') + '원';
}

function formatDate(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type} show`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function saveHistory() {
    localStorage.setItem('paymentHistory', JSON.stringify(paymentHistory));
}

function formatPriceInput(value) {
    const num = value.replace(/[^\d]/g, '');
    return num ? parseInt(num).toLocaleString('ko-KR') : '';
}

// ===== Login Functions =====
function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === '1234') {
        loginPage.style.display = 'none';
        mainPage.style.display = 'block';
        errorMessage.style.display = 'none';
        showToast('로그인 성공!');
    } else {
        errorMessage.textContent = '아이디 또는 비밀번호가 올바르지 않습니다.';
        errorMessage.style.display = 'block';
    }
}

function handleLogout() {
    mainPage.style.display = 'none';
    loginPage.style.display = 'flex';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';

    // Reset state
    mainStudentSelect.value = '';
    selectedStudent = null;
    paymentItems = [];
    selectedStudentInfo.style.display = 'none';
    paymentItemsSection.style.display = 'none';
    renderPaymentItems();

    showToast('로그아웃 되었습니다.');
}

// ===== Page Navigation =====
function switchPage(pageName) {
    menuItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === pageName) {
            item.classList.add('active');
        }
    });

    paymentPage.style.display = pageName === 'payment' ? 'block' : 'none';
    historyPage.style.display = pageName === 'history' ? 'block' : 'none';

    if (pageName === 'history') {
        renderHistory();
    }
}

// ===== Student Selection =====
function handleStudentSelect() {
    const studentId = mainStudentSelect.value;

    if (studentId) {
        selectedStudent = students.find(s => s.id === parseInt(studentId));
        selectedStudentName.textContent = selectedStudent.name;
        selectedStudentInfo.style.display = 'flex';
        paymentItemsSection.style.display = 'block';
    } else {
        selectedStudent = null;
        selectedStudentInfo.style.display = 'none';
        paymentItemsSection.style.display = 'none';
    }
}

function renderMainStudentSelect() {
    mainStudentSelect.innerHTML = '<option value="">학생을 선택하세요</option>' +
        students.map(student => `
            <option value="${student.id}">${student.name}</option>
        `).join('');
}

// ===== Payment Items =====
function renderPaymentItems() {
    if (paymentItems.length === 0) {
        emptyItemState.style.display = 'block';
        paymentSummary.style.display = 'none';
        paymentItemList.innerHTML = '';
        paymentItemList.appendChild(emptyItemState);
        return;
    }

    emptyItemState.style.display = 'none';
    paymentSummary.style.display = 'block';

    const itemsHtml = paymentItems.map((item, index) => `
        <div class="payment-item-row" data-index="${index}">
            <div class="item-info">
                <span class="item-title">${item.title}</span>
                <span class="item-price">${formatPrice(item.price)}</span>
            </div>
            <button class="item-remove" data-index="${index}">×</button>
        </div>
    `).join('');

    paymentItemList.innerHTML = itemsHtml;

    // Update total
    const total = paymentItems.reduce((sum, item) => sum + item.price, 0);
    totalAmountEl.textContent = formatPrice(total);
}

function addPaymentItem(title, price) {
    paymentItems.push({ title, price });
    renderPaymentItems();
}

function removePaymentItem(index) {
    paymentItems.splice(index, 1);
    renderPaymentItems();
}

// ===== Add Item Modal =====
function openAddItemModal() {
    // Reset modal
    currentTab = 'preset';
    tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === 'preset'));
    tabPreset.classList.add('active');
    tabCustom.classList.remove('active');

    presetCategory.value = 'product';
    updatePresetItems();
    presetItem.value = '';
    presetPriceDisplay.style.display = 'none';

    customItemTitle.value = '';
    customItemPrice.value = '';

    addItemModal.style.display = 'flex';
}

function closeAddItemModal() {
    addItemModal.style.display = 'none';
}

function updatePresetItems() {
    const category = presetCategory.value;

    if (category === 'product') {
        presetItem.innerHTML = '<option value="">교재를 선택하세요</option>' +
            products.map(p => `
                <option value="${p.id}" data-price="${p.price}">${p.name}</option>
            `).join('');
    } else {
        presetItem.innerHTML = '<option value="">학원비를 선택하세요</option>' +
            Object.entries(tuitionTypes).map(([key, t]) => `
                <option value="${key}" data-price="${t.price}">${t.name} - ${t.desc}</option>
            `).join('');
    }

    presetPriceDisplay.style.display = 'none';
}

function handlePresetItemChange() {
    const selectedOption = presetItem.options[presetItem.selectedIndex];
    if (selectedOption && selectedOption.value) {
        const price = parseInt(selectedOption.dataset.price);
        presetPriceValue.textContent = formatPrice(price);
        presetPriceDisplay.style.display = 'flex';
    } else {
        presetPriceDisplay.style.display = 'none';
    }
}

function handleAddItem() {
    if (currentTab === 'preset') {
        const selectedOption = presetItem.options[presetItem.selectedIndex];
        if (!selectedOption || !selectedOption.value) {
            showToast('항목을 선택해주세요.', 'error');
            return;
        }

        const title = selectedOption.textContent.split(' - ')[0];
        const price = parseInt(selectedOption.dataset.price);
        addPaymentItem(title, price);
    } else {
        const title = customItemTitle.value.trim();
        const priceStr = customItemPrice.value.replace(/[^\d]/g, '');

        if (!title) {
            showToast('제목을 입력해주세요.', 'error');
            return;
        }

        if (!priceStr || parseInt(priceStr) <= 0) {
            showToast('올바른 가격을 입력해주세요.', 'error');
            return;
        }

        addPaymentItem(title, parseInt(priceStr));
    }

    closeAddItemModal();
    showToast('항목이 추가되었습니다.');
}

// ===== Payment Method Toggle =====
function updatePaymentMethodUI() {
    if (currentPaymentMethod === 'ic') {
        cardInfo.style.display = 'none';
        icCardInfo.style.display = 'block';
    } else {
        cardInfo.style.display = 'block';
        icCardInfo.style.display = 'none';
    }

    paymentMethodLabels.forEach(label => {
        const input = label.querySelector('input');
        label.classList.toggle('selected', input.value === currentPaymentMethod);
    });
}

// ===== Payment Modal =====
function openPaymentModal() {
    if (paymentItems.length === 0) {
        showToast('결제할 항목을 추가해주세요.', 'error');
        return;
    }

    // Fill confirm info
    confirmStudent.textContent = selectedStudent.name;

    confirmItemList.innerHTML = paymentItems.map(item => `
        <div class="confirm-item-row">
            <span class="item-name">${item.title}</span>
            <span class="item-price">${formatPrice(item.price)}</span>
        </div>
    `).join('');

    const total = paymentItems.reduce((sum, item) => sum + item.price, 0);
    confirmTotal.textContent = formatPrice(total);

    // Reset to IC card as default
    currentPaymentMethod = 'ic';
    document.querySelector('input[name="payment-method"][value="ic"]').checked = true;
    updatePaymentMethodUI();

    // Reset card inputs
    cardNumber.value = '';
    cardExpiry.value = '';
    cardCvc.value = '';

    paymentModal.style.display = 'flex';
}

function closePaymentModal() {
    paymentModal.style.display = 'none';
}

function handlePayment() {
    // Validation for credit card
    if (currentPaymentMethod === 'card') {
        const cardNum = cardNumber.value.replace(/-/g, '');
        const expiry = cardExpiry.value;
        const cvc = cardCvc.value;

        if (cardNum.length < 16) {
            showToast('카드 번호를 정확히 입력해주세요.', 'error');
            return;
        }

        if (expiry.length < 5) {
            showToast('유효기간을 정확히 입력해주세요.', 'error');
            return;
        }

        if (cvc.length < 3) {
            showToast('CVC를 정확히 입력해주세요.', 'error');
            return;
        }
    }

    // Close payment modal and show processing modal
    closePaymentModal();
    showProcessingModal();
}

// ===== Processing Modal =====
function showProcessingModal() {
    processingText.textContent = '결제중...';
    processingText.classList.remove('success');
    processingModal.style.display = 'flex';

    // Simulate payment processing (2 seconds)
    setTimeout(() => {
        processingText.textContent = '결제가 완료되었습니다.';
        processingText.classList.add('success');

        // Hide spinner
        document.querySelector('.processing-spinner').style.display = 'none';

        // Complete payment after showing success message (1.5 seconds)
        setTimeout(() => {
            completePayment();
            closeProcessingModal();
        }, 1500);
    }, 2000);
}

function closeProcessingModal() {
    processingModal.style.display = 'none';
    // Reset spinner visibility for next time
    document.querySelector('.processing-spinner').style.display = 'block';
}

function completePayment() {
    const total = paymentItems.reduce((sum, item) => sum + item.price, 0);
    const itemTitles = paymentItems.map(item => item.title).join(', ');

    const cardLast4 = currentPaymentMethod === 'ic' ? 'IC' : cardNumber.value.replace(/-/g, '').slice(-4);

    const payment = {
        id: Date.now(),
        title: itemTitles,
        items: [...paymentItems],
        amount: total,
        studentId: selectedStudent.id,
        studentName: selectedStudent.name,
        paymentMethod: currentPaymentMethod === 'ic' ? 'IC 카드' : '신용카드',
        cardLast4: cardLast4,
        date: new Date().toISOString()
    };

    paymentHistory.push(payment);
    saveHistory();

    // Reset payment items
    paymentItems = [];
    renderPaymentItems();
}

// ===== History Rendering =====
function renderHistory() {
    if (paymentHistory.length === 0) {
        historyList.innerHTML = '<div class="empty-state">결제 내역이 없습니다.</div>';
        return;
    }

    const sortedHistory = [...paymentHistory].sort((a, b) =>
        new Date(b.date) - new Date(a.date)
    );

    historyList.innerHTML = sortedHistory.map(item => `
        <div class="history-item">
            <div class="history-left">
                <span class="history-title">${item.title}</span>
                <div class="history-meta">
                    <span>${item.studentName}</span>
                    <span>${item.paymentMethod || '카드'} ${item.cardLast4}</span>
                    <span>${formatDate(item.date)}</span>
                </div>
            </div>
            <div class="history-right">
                <span class="history-amount">${formatPrice(item.amount)}</span>
                <span class="history-status success">결제완료</span>
            </div>
        </div>
    `).join('');
}

// ===== Input Formatting =====
function formatCardNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.substring(0, 16);
    let formatted = '';
    for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formatted += '-';
        }
        formatted += value[i];
    }
    e.target.value = formatted;
}

function formatExpiry(e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.substring(0, 4);
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2);
    }
    e.target.value = value;
}

function formatCvc(e) {
    let value = e.target.value.replace(/\D/g, '');
    e.target.value = value.substring(0, 3);
}

// ===== Clear History =====
function clearHistory() {
    if (confirm('모든 결제 내역을 삭제하시겠습니까?')) {
        paymentHistory = [];
        saveHistory();
        renderHistory();
        showToast('결제 내역이 초기화되었습니다.');
    }
}

// ===== Event Listeners =====
loginForm.addEventListener('submit', handleLogin);
logoutBtn.addEventListener('click', handleLogout);

menuItems.forEach(item => {
    item.addEventListener('click', () => {
        switchPage(item.dataset.page);
    });
});

// Student selection
mainStudentSelect.addEventListener('change', handleStudentSelect);

// Add item button
addItemBtn.addEventListener('click', openAddItemModal);

// Payment item list - remove button
paymentItemList.addEventListener('click', (e) => {
    if (e.target.classList.contains('item-remove')) {
        const index = parseInt(e.target.dataset.index);
        removePaymentItem(index);
    }
});

// Proceed to payment
proceedPaymentBtn.addEventListener('click', openPaymentModal);

// Add Item Modal
addItemModalClose.addEventListener('click', closeAddItemModal);
addItemModalCancel.addEventListener('click', closeAddItemModal);
addItemModal.addEventListener('click', (e) => {
    if (e.target === addItemModal) closeAddItemModal();
});
addItemModalConfirm.addEventListener('click', handleAddItem);

// Tab switching
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        currentTab = btn.dataset.tab;
        tabBtns.forEach(b => b.classList.toggle('active', b === btn));
        tabPreset.classList.toggle('active', currentTab === 'preset');
        tabCustom.classList.toggle('active', currentTab === 'custom');
    });
});

// Preset category change
presetCategory.addEventListener('change', updatePresetItems);
presetItem.addEventListener('change', handlePresetItemChange);

// Custom price formatting
customItemPrice.addEventListener('input', (e) => {
    e.target.value = formatPriceInput(e.target.value);
});

// Payment Modal
modalClose.addEventListener('click', closePaymentModal);
modalCancel.addEventListener('click', closePaymentModal);
paymentModal.addEventListener('click', (e) => {
    if (e.target === paymentModal) closePaymentModal();
});
modalConfirm.addEventListener('click', handlePayment);

// Payment method change
paymentMethods.forEach(method => {
    method.addEventListener('change', (e) => {
        currentPaymentMethod = e.target.value;
        updatePaymentMethodUI();
    });
});

// Card input formatting
cardNumber.addEventListener('input', formatCardNumber);
cardExpiry.addEventListener('input', formatExpiry);
cardCvc.addEventListener('input', formatCvc);

// Clear history
clearHistoryBtn.addEventListener('click', clearHistory);

// ===== Initialize =====
function init() {
    renderMainStudentSelect();
    renderPaymentItems();
    renderHistory();
}

init();
