function check(){
  const correct = document.getElementById("correct");
  const result = document.getElementById("result");

  if(correct.checked){
    result.innerText = "✅ إجابة صحيحة";
  } else {
    result.innerText = "❌ إجابة خاطئة";
  }
}
function submitExam(){
  const answers = document.getElementsByName("q");
  let score = 0;

  answers.forEach(ans => {
    if(ans.checked && ans.value == "1"){
      score = 100;
    }
  });

  document.getElementById("result").innerText =
    score === 100 ? "✅ ممتاز! إجابة صحيحة" : "❌ حاول مرة أخرى";

  // حفظ التقدم
  let progress = localStorage.getItem("progress") || 0;
  progress = Number(progress) + (score === 100 ? 20 : 0);
  if(progress > 100) progress = 100;

  localStorage.setItem("progress", progress);

  // حفظ الشارات
  if(score === 100){
    localStorage.setItem("physicsBadge", "true");
  }

  // عداد الإنجازات
  let achievements = localStorage.getItem("achievements") || 0;
  achievements++;
  localStorage.setItem("achievements", achievements);
}
