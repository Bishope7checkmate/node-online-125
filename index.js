
// 1. جلب البيانات من LocalStorage وتحويلها لمصفوفة Objects
let students = JSON.parse(localStorage.getItem('students')) || [];

// تشغيل دالة العرض أول ما الصفحة تفتح
displayStudents();

// 2. معالجة الـ Form عند الإرسال
document.getElementById('studentForm').addEventListener('submit', function(e){
    e.preventDefault();
    
    let name = document.getElementById('name').value;
    let age = document.getElementById('age').value;
    let course = document.getElementById('course').value;
    
    let newStudent = { name, age, course };
    
    students.push(newStudent); // إضافة الكائن للمصفوفة
    
    // حفظ المصفوفة كاملة في LocalStorage بعد التحديث
    localStorage.setItem('students', JSON.stringify(students));
    
    displayStudents(); // تحديث الجدول فوراً بدون ريفريش
    this.reset();      // تفريغ الحقول
});

// 3. دالة عرض الطلاب (Dynamic Rendering)
function displayStudents() {
    let table = document.getElementById('studentTable');
    table.innerHTML = "";
    students.forEach((student, index) => {
        table.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>
                <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#updateModal" onclick="updateStudent(${index})">Update</button>
<button class="btn btn-danger" onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function updateStudent(index) {
    let student = students[index];
    document.getElementById('updateIndex').value = index;
    document.getElementById('updateName').value = student.name;
    document.getElementById('updateAge').value = student.age;
    document.getElementById('updateCourse').value = student.course;
}
// دالة تجهيز البيانات ووضعها في الـ Modal
function updateStudent(index) {
    let student = students[index];
    document.getElementById('updateIndex').value = index;
    document.getElementById('updateName').value = student.name;
    document.getElementById('updateAge').value = student.age;
    document.getElementById('updateCourse').value = student.course;
}

// الـ Listener الخاص بفروم التعديل عند عمل Submit
document.getElementById('updateForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let index = document.getElementById('updateIndex').value;
    let updateName = document.getElementById('updateName').value;
    let updateAge = document.getElementById('updateAge').value;
    let updateCourse = document.getElementById('updateCourse').value;

    // تحديث المصفوفة بالبيانات الجديدة
    students[index] = {
        name: updateName,
        age: updateAge,
        course: updateCourse
    };

    // حفظ التعديلات في الـ Local Storage
    localStorage.setItem('students', JSON.stringify(students));

    // تحديث عرض الجدول
    displayStudents();

    // إغلاق الـ Modal تلقائياً بعد الحفظ
    let modalElement = document.getElementById('updateModal');
    let modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance.hide();
});
function deleteStudent(index) {
    // حذف الطالب من المصفوفة باستخدام الـ index
    students.splice(index, 1);

    // تحديث البيانات في الـ Local Storage عشان الحذف يثبت
    localStorage.setItem('students', JSON.stringify(students));

    // إعادة عرض الجدول بعد الحذف
    displayStudents();
}