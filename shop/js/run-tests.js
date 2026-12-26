const result = document.getElementById("result");

try {
  // Ждём загрузки и выполнения тестов
  await import("./tests.js");
} catch (error) {
  result.textContent = "Не удалось запустить проверки";

  console.error(error);
}
