// بيانات الربط الخاصة بقاعدة بيانات Supabase (تم وضع بياناتك المباشرة هنا)
const SUPABASE_URL = "https://tlrxnyjnldkfqzggmldv.supabase.co/rest/v1";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRscnhueWpubGRrZnF6Z2dtbGR2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM0NTEzNDIsImV4cCI6MjA5OTAyNzM0Mn0.9qabHX4bt6O42_X7vlOip4thV8LwR_Bket0cxRO3vNg";

document.getElementById('student-form').addEventListener('submit', async function(event) {
    // منع الصفحة من إعادة التحميل الافتراضية عند إرسال النموذج
    event.preventDefault();

    // 1. جلب القيم من خانات الإدخال في الموقع
    const studentName = document.getElementById('student-name').value;
    const studentId = parseInt(document.getElementById('student-id').value);
    const gradeIslamic = parseInt(document.getElementById('grade-islamic').value);
    const gradeArabic = parseInt(document.getElementById('grade-arabic').value);
    const gradeEnglish = parseInt(document.getElementById('grade-english').value);
    const gradeMath = parseInt(document.getElementById('grade-math').value);
    const gradeBiology = parseInt(document.getElementById('grade-biology').value);
    const gradePhysics = parseInt(document.getElementById('grade-physics').value);
    const gradeChemistry = parseInt(document.getElementById('grade-chemistry').value);

    // 2. تجهيز البيانات وتنسيقها بنفس أسماء الأعمدة الدقيقة في Supabase
    const studentData = {
        student_id: studentId,
        student_name: studentName,
        islamic: gradeIslamic,
        arabic: gradeArabic,
        english: gradeEnglish,
        math: gradeMath,
        biology: gradeBiology,
        physics: gradePhysics,
        chemistry: gradeChemistry
    };

    try {
        // 3. إرسال البيانات السحابية إلى جدول الطلاب في Supabase عبر طلب Fetch
        const response = await fetch(`${SUPABASE_URL}/students`, {
            method: 'POST',
            headers: {
                'apikey': SUPABASE_ANON_KEY,
                'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation'
            },
            body: JSON.stringify(studentData)
        });

        // 4. فحص النتيجة إذا تمت العملية بنجاح
        if (response.ok) {
            alert('تم حفظ بيانات الطالب بنجاح في قاعدة البيانات السحابية!');
            
            // تحديث الجدول المعروض في الصفحة أمامك للـتأكيد الفوري
            const tableBody = document.querySelector('#students-table tbody');
            if (tableBody.rows.length === 1 && tableBody.rows[0].cells[0].colSpan === 9) {
                tableBody.innerHTML = '';
            }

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
            tableBody.appendChild(newRow);

            // تصفير خانات النموذج لتصبح فارغة وجاهزة لطالب آخر
            document.getElementById('student-form').reset();
        } else {
            const errorData = await response.json();
            alert('حدث خطأ أثناء الحفظ: ' + (errorData.message || 'تأكد من إعدادات الجدول'));
        }
    } catch (error) {
        console.error('Error:', error);
        alert('فشل الاتصال بقاعدة البيانات. تأكد من جودة الإنترنت.');
    }
});
