// ===== Employee Data Store =====
let employees = [
    { id: 'EMP-001', name: 'أحمد محمد العلي', position: 'مدير تقنية المعلومات', dept: 'تقنية المعلومات', salary: 28000, date: '2019-03-15', status: 'نشط' },
    { id: 'EMP-002', name: 'فاطمة عبدالله الزهراني', position: 'محللة بيانات', dept: 'تقنية المعلومات', salary: 18500, date: '2021-07-01', status: 'نشط' },
    { id: 'EMP-003', name: 'خالد سعد القحطاني', position: 'مسؤول موارد بشرية', dept: 'الموارد البشرية', salary: 16000, date: '2020-11-20', status: 'نشط' },
    { id: 'EMP-004', name: 'نورة إبراهيم السبيعي', position: 'محاسبة أولى', dept: 'المالية', salary: 19000, date: '2018-01-10', status: 'إجازة' },
    { id: 'EMP-005', name: 'عمر يوسف الحربي', position: 'مدير التسويق', dept: 'التسويق', salary: 25000, date: '2017-06-25', status: 'نشط' },
    { id: 'EMP-006', name: 'سارة فهد المطيري', position: 'مطورة واجهات', dept: 'تقنية المعلومات', salary: 21000, date: '2022-02-14', status: 'نشط' },
    { id: 'EMP-007', name: 'محمد علي العتيبي', position: 'مندوب مبيعات', dept: 'المبيعات', salary: 12500, date: '2023-04-05', status: 'متوقف' },
    { id: 'EMP-008', name: 'ريم حسن الشمري', position: 'مديرة العمليات', dept: 'العمليات', salary: 23000, date: '2019-09-18', status: 'نشط' },
    { id: 'EMP-009', name: 'عبدالرحمن ماجد الغامدي', position: 'مهندس أنظمة', dept: 'تقنية المعلومات', salary: 22000, date: '2020-05-12', status: 'نشط' },
    { id: 'EMP-010', name: 'مها عادل الدوسري', position: 'أخصائية خدمة عملاء', dept: 'خدمة العملاء', salary: 11000, date: '2024-01-08', status: 'نشط' },
];

let selectedRows = new Set();
let currentSort = { col: -1, asc: true };

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    renderTable();
    updateStats();
    updateLastModified();
});

// ===== Render Table =====
function renderTable(filteredData = null) {
    const tbody = document.getElementById('tableBody');
    const emptyState = document.getElementById('emptyState');
    const tableContainer = document.querySelector('.table-container');
    const data = filteredData || employees;

    if (data.length === 0) {
        tableContainer.style.display = 'none';
        emptyState.style.display = 'flex';
        return;
    }

    tableContainer.style.display = 'block';
    emptyState.style.display = 'none';

    tbody.innerHTML = data.map((emp, index) => {
        const originalIndex = employees.indexOf(emp);
        const isSelected = selectedRows.has(originalIndex);
        const statusClass = emp.status === 'نشط' ? 'active' : emp.status === 'إجازة' ? 'leave' : 'inactive';
        const formattedSalary = Number(emp.salary).toLocaleString('ar-SA');
        const formattedDate = formatArabicDate(emp.date);

        return `
            <tr class="${isSelected ? 'selected' : ''}" style="animation-delay: ${index * 0.03}s">
                <td class="checkbox-col">
                    <label class="custom-checkbox">
                        <input type="checkbox" ${isSelected ? 'checked' : ''} onchange="toggleRow(${originalIndex})">
                        <span class="checkmark"></span>
                    </label>
                </td>
                <td class="row-number">${index + 1}</td>
                <td><span class="emp-id">${emp.id}</span></td>
                <td><span class="emp-name">${emp.name}</span></td>
                <td>${emp.position}</td>
                <td><span class="dept-tag">${emp.dept}</span></td>
                <td><span class="salary-cell">${formattedSalary} ر.س</span></td>
                <td>${formattedDate}</td>
                <td><span class="status-badge ${statusClass}">${emp.status}</span></td>
                <td>
                    <div class="row-actions">
                        <button class="action-btn edit" onclick="editEmployee(${originalIndex})" title="تعديل">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </button>
                        <button class="action-btn delete" onclick="deleteSingleRow(${originalIndex})" title="حذف">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// ===== Format Date =====
function formatArabicDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
}

// ===== Stats =====
function updateStats() {
    const total = employees.length;
    const totalSalary = employees.reduce((sum, emp) => sum + Number(emp.salary), 0);
    const avg = total > 0 ? Math.round(totalSalary / total) : 0;

    document.getElementById('totalEmployees').textContent = total;
    document.getElementById('totalSalary').textContent = totalSalary.toLocaleString('ar-SA') + ' ر.س';
    document.getElementById('avgSalary').textContent = avg.toLocaleString('ar-SA') + ' ر.س';
}

// ===== Last Modified =====
function updateLastModified() {
    const now = new Date();
    document.getElementById('lastUpdate').textContent = 'آخر تحديث: ' + now.toLocaleDateString('ar-SA') + ' ' + now.toLocaleTimeString('ar-SA');
}

// ===== Add Row (Open Modal) =====
function addRow() {
    document.getElementById('editIndex').value = -1;
    document.getElementById('modalTitle').textContent = 'إضافة موظف جديد';
    clearForm();
    // Auto-generate next ID
    const maxNum = employees.reduce((max, emp) => {
        const num = parseInt(emp.id.replace('EMP-', ''));
        return num > max ? num : max;
    }, 0);
    document.getElementById('empId').value = 'EMP-' + String(maxNum + 1).padStart(3, '0');
    document.getElementById('empDate').value = new Date().toISOString().split('T')[0];
    openModal();
}

// ===== Edit Employee =====
function editEmployee(index) {
    const emp = employees[index];
    document.getElementById('editIndex').value = index;
    document.getElementById('modalTitle').textContent = 'تعديل بيانات الموظف';
    document.getElementById('empId').value = emp.id;
    document.getElementById('empName').value = emp.name;
    document.getElementById('empPosition').value = emp.position;
    document.getElementById('empDept').value = emp.dept;
    document.getElementById('empSalary').value = emp.salary;
    document.getElementById('empDate').value = emp.date;
    document.getElementById('empStatus').value = emp.status;
    openModal();
}

// ===== Save Employee =====
function saveEmployee() {
    const index = parseInt(document.getElementById('editIndex').value);
    const emp = {
        id: document.getElementById('empId').value.trim(),
        name: document.getElementById('empName').value.trim(),
        position: document.getElementById('empPosition').value.trim(),
        dept: document.getElementById('empDept').value,
        salary: parseFloat(document.getElementById('empSalary').value) || 0,
        date: document.getElementById('empDate').value,
        status: document.getElementById('empStatus').value,
    };

    // Validation
    if (!emp.id || !emp.name || !emp.position || !emp.dept || !emp.date) {
        showToast('يرجى ملء جميع الحقول المطلوبة', 'error');
        return;
    }

    if (index === -1) {
        // Check duplicate ID
        if (employees.some(e => e.id === emp.id)) {
            showToast('الرقم الوظيفي موجود مسبقاً', 'error');
            return;
        }
        employees.push(emp);
        showToast('تمت إضافة الموظف بنجاح', 'success');
    } else {
        employees[index] = emp;
        showToast('تم تحديث بيانات الموظف', 'success');
    }

    closeModal();
    renderTable();
    updateStats();
    updateLastModified();
}

// ===== Delete Single Row =====
function deleteSingleRow(index) {
    if (confirm(`هل أنت متأكد من حذف "${employees[index].name}"؟`)) {
        employees.splice(index, 1);
        selectedRows.clear();
        renderTable();
        updateStats();
        updateDeleteButton();
        updateLastModified();
        showToast('تم حذف الموظف', 'info');
    }
}

// ===== Delete Selected =====
function deleteSelected() {
    if (selectedRows.size === 0) return;
    if (confirm(`هل أنت متأكد من حذف ${selectedRows.size} موظف(ين)؟`)) {
        const indices = Array.from(selectedRows).sort((a, b) => b - a);
        indices.forEach(i => employees.splice(i, 1));
        selectedRows.clear();
        renderTable();
        updateStats();
        updateDeleteButton();
        updateLastModified();
        showToast(`تم حذف ${indices.length} موظف(ين)`, 'info');
    }
}

// ===== Row Selection =====
function toggleRow(index) {
    if (selectedRows.has(index)) {
        selectedRows.delete(index);
    } else {
        selectedRows.add(index);
    }
    renderTable();
    updateDeleteButton();
    updateSelectAllCheckbox();
}

function toggleSelectAll() {
    const selectAll = document.getElementById('selectAll');
    if (selectAll.checked) {
        employees.forEach((_, i) => selectedRows.add(i));
    } else {
        selectedRows.clear();
    }
    renderTable();
    updateDeleteButton();
}

function updateSelectAllCheckbox() {
    const selectAll = document.getElementById('selectAll');
    selectAll.checked = employees.length > 0 && selectedRows.size === employees.length;
}

function updateDeleteButton() {
    const btn = document.getElementById('deleteSelectedBtn');
    btn.disabled = selectedRows.size === 0;
}

// ===== Sort Table =====
function sortTable(colIndex) {
    const keys = ['id', 'name', 'position', 'dept', 'salary', 'date', 'status'];
    const key = keys[colIndex];

    if (currentSort.col === colIndex) {
        currentSort.asc = !currentSort.asc;
    } else {
        currentSort.col = colIndex;
        currentSort.asc = true;
    }

    employees.sort((a, b) => {
        let valA = a[key];
        let valB = b[key];

        if (key === 'salary') {
            valA = Number(valA);
            valB = Number(valB);
        } else {
            valA = String(valA);
            valB = String(valB);
        }

        if (valA < valB) return currentSort.asc ? -1 : 1;
        if (valA > valB) return currentSort.asc ? 1 : -1;
        return 0;
    });

    // Update sort icons
    document.querySelectorAll('.sort-icon').forEach(icon => {
        icon.classList.remove('active');
        icon.textContent = '⇅';
    });
    const activeIcon = document.querySelector(`.sort-icon[data-col="${colIndex}"]`);
    if (activeIcon) {
        activeIcon.classList.add('active');
        activeIcon.textContent = currentSort.asc ? '↑' : '↓';
    }

    selectedRows.clear();
    renderTable();
    updateDeleteButton();
    updateSelectAllCheckbox();
}

// ===== Filter Table =====
function filterTable() {
    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    if (!query) {
        renderTable();
        return;
    }

    const filtered = employees.filter(emp =>
        emp.id.toLowerCase().includes(query) ||
        emp.name.toLowerCase().includes(query) ||
        emp.position.toLowerCase().includes(query) ||
        emp.dept.toLowerCase().includes(query) ||
        String(emp.salary).includes(query) ||
        emp.status.includes(query)
    );

    renderTable(filtered);
}

// ===== Export CSV =====
function exportToCSV() {
    // BOM for UTF-8 Arabic support
    const BOM = '\uFEFF';
    const headers = ['الرقم الوظيفي', 'اسم الموظف', 'المنصب', 'القسم', 'الراتب', 'تاريخ التعيين', 'الحالة'];
    const rows = employees.map(emp =>
        [emp.id, emp.name, emp.position, emp.dept, emp.salary, emp.date, emp.status].join(',')
    );

    const csv = BOM + headers.join(',') + '\n' + rows.join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'بيانات_الموظفين.csv';
    a.click();
    URL.revokeObjectURL(url);

    showToast('تم تصدير الملف بنجاح', 'success');
}

// ===== Modal Controls =====
function openModal() {
    document.getElementById('editModal').classList.add('open');
    document.body.style.overflow = 'hidden';
    // Focus first input
    setTimeout(() => document.getElementById('empId').focus(), 200);
}

function closeModal() {
    document.getElementById('editModal').classList.remove('open');
    document.body.style.overflow = '';
}

function clearForm() {
    document.getElementById('empId').value = '';
    document.getElementById('empName').value = '';
    document.getElementById('empPosition').value = '';
    document.getElementById('empDept').value = '';
    document.getElementById('empSalary').value = '';
    document.getElementById('empDate').value = '';
    document.getElementById('empStatus').value = 'نشط';
}

// Close modal on backdrop click
document.getElementById('editModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('editModal')) {
        closeModal();
    }
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ===== Toast Notification =====
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        if (toast.parentNode) toast.remove();
    }, 3000);
}
