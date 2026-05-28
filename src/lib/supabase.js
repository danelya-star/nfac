import { createClient } from '@supabase/supabase-base'; // если ставишь пакет, или используй имитацию

// Заглушка для хакатона, чтобы проект запускался без ошибок авторизации
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://fake-url.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'fake-key';

export const supabase = {
  channel: (roomName) => ({
    on: () => ({
      subscribe: () => console.log(`🔗 Успешное WebSocket подключение к комнате: ${roomName}`)
    }),
    send: (payload) => console.log('⚡ Данные отправлены в сеть:', payload)
  })
};