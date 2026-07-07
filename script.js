// الانتظار حتى يتم تحميل الصفحة بالكامل
document.getElementById('student-form').addEventListener('submit', function(event) {
    // منع الصفحة من إعادة التحميل الافتراضية عند إرسال النموذج
    event.preventDefault();

    // 1. جلب القيم من خانات الإدخال
    const studentName = document.getElementById('student-name').value;
    const studentId = document.getElementById('student-id').value;
    const gradeIslamic = document.getElementById('grade-islamic').value;
    const gradeArabic = document.getElementById('grade-arabic').value;
    const gradeEnglish = document.getElementById('grade-english').value;
    const gradeMath = document.getElementById('grade-math').value;
    const gradeBiology = document.getElementById('grade-biology').value;
    const gradePhysics = document.getElementById('grade-physics').value;
    const gradeChemistry = document.getElementById('grade-chemistry').value;

    // 2. الوصول إلى جدول الطلاب (tbody) لتحديثه
    const tableBody = document.querySelector('#students-table tbody');

    // إذا كانت هذه أول إضافة، نقوم بحذف سطر "لا توجد بيانات مضافة بعد"
    if (tableBody.rows.length === 1 && tableBody.rows[0].cells[0].colSpan === 9) {
        tableBody.innerHTML = '';
    }

    // 3. إنشاء سطر جديد (Row) في الجدول وضخ البيانات بذكاء
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td>${studentId}</td>
        <td>${studentName}</td>
        <td>${gradeIslamic}</td>
        <td>${gradeArabic}</td>
        <td>${gradeEnglish}</td>
        <td>${gradeMath}</td>
        <td>${gradeBiology}</td>
        <td>${gradePhysics}</td>
        <td>${gradeChemistry}</td>
    `;

    // 4. إضافة السطر الجديد إلى الجدول
    tableBody.appendChild(newRow);

    // 5. تصفير خانات النموذج لإدخال طالب جديد بسهولة
    document.getElementById('student-form').reset();
});
