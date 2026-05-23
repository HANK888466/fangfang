// 等页面完全加载后再绑定（避免偶发找不到元素）
document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("fahrenheit");
  const button = document.getElementById("convert-btn");
  const result = document.getElementById("result");

  // 若这三行在控制台报错，说明 HTML 的 id 或 script 引用有问题
  if (!input || !button || !result) {
    console.error("找不到 input / button / result，请检查 index.html");
    return;
  }

  button.addEventListener("click", function () {
    const f = parseFloat(input.value);

    if (isNaN(f)) {
      result.textContent = "请输入有效的数字";
      return;
    }

    const c = (f - 32) * 5 / 9;
    result.textContent = `华氏 ${f} 度 = 摄氏 ${c.toFixed(2)} 度`;
  });

  console.log("步骤3：脚本已加载，可以输入数字后点「转换」");
});
