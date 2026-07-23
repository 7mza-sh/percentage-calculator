// المتغيرات
let text = document.getElementById('container');
let mark = document.getElementById('mark');
let fullMark = document.getElementById('full-mark');
let btn = document.getElementById('btn');
let resultValue = 0;

// دالة التحقق
function calcCheck() {
  if (mark.value !== '' && fullMark.value !== '' &&
    mark.value > 0 && fullMark.value > 0 &&
    Number(mark.value) <= Number(fullMark.value)) {
    return true;
  }
  else {
    if (mark.value === '' || fullMark.value === '') {
      return 'لا تترك الحقول فارغة..!';
    }
    else if (mark.value > fullMark.value) {
      return 'يجب أن تكون الدرجة أصغر من الدرجة الكلية أو تساويها..!'
    }
    else {
      return 'لا تدخل أعدادًا سالبة..!';
    }
  }
}

// حالة الطالب
function status() {
  if (resultValue >= 50) {
    return 'Sucsessful';
  }
  else {
    return 'Failed';
  }
}

// دالة الحساب
function calc(check) {
  if (check === true) {
    resultValue = Math.round((mark.value / fullMark.value) * 100);
    text.innerHTML = `
    <h2>Mark: ${mark.value}</h2>
    <h2>Full Mark: ${fullMark.value}</h2>
    <h2>Result: ${resultValue + '%'}</h2>
    <h2>Status: ${status ()}</h2>
    <button class="inp" onclick="location.reload()">Try Again</button>
    `
  }
  else {
    alert(check);
  }
}
btn.addEventListener('click', () => calc(calcCheck()));