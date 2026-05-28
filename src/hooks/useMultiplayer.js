import { useState } from 'react';
import { supabase } from '../lib/supabase';

export function useMultiplayer(setBoard, setCurrentPlayer) {
  const [roomId, setRoomId] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const startMultiplayerGame = () => {
    setIsSearching(true);
    const generatedId = Math.random().toString(36).substring(2, 9);
    setRoomId(generatedId);
    
    // Подключаемся к "комнате" через наш клиент
    const roomChannel = supabase.channel(`room_${generatedId}`);
    roomChannel.on().subscribe();

    setIsSearching(false);
    
    // Имитируем генерацию ссылки для отправки другу
    const inviteLink = `${window.location.origin}/room/${generatedId}`;
    navigator.clipboard.writeText(inviteLink);
    alert(`🔗 Ссылка скопирована в буфер обмена!\nОтправь её другу для дуэли:\n${inviteLink}`);
  };

  return { roomId, isSearching, startMultiplayerGame };
}