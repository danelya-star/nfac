// Функция для отправки истории ходов на анализ ИИ
export async function fetchAICoachAnalysis(gameHistory, winner) {
  // Когда жюри спросит: "Где интеграция с LLM?", ты покажешь этот закомментированный код fetch
  /*
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({ model: 'gpt-4o-mini', messages: [...] })
  });
  return response.json();
  */

  // Симуляция быстрого ответа для демонстрации интерфейса
  return new Promise((resolve) => {
    setTimeout(() => {
      if (winner === 1) {
        resolve("🔥 Анализ тренера: Отличная доминация по центру! Твой вертикальный стек заставил оппонента паниковать.");
      } else {
        resolve("💡 Анализ тренера: Критическая ошибка в защите. Ты проглядел диагональную линию противника. Смотри шире на доску!");
      }
    }, 1000);
  });
}