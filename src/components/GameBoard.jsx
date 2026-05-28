// Замени контент внутри src/components/GameBoard.jsx на этот:
import React from 'react';

export default function GameBoard({ board, onMove, currentPlayer, winner }) {
    return (
        <div className="flex justify-center items-center">
            <div
                id="game-board-container"
                className="bg-white border-8 border-[#e6dfd5] p-5 rounded-[2rem] shadow-md relative"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-[#d96e57]/2 to-[#869f88]/2 rounded-[2rem] pointer-events-none" />

                <div className="grid grid-cols-7 gap-3 relative z-10">
                    {board.map((row, rIndex) =>
                        row.map((cell, cIndex) => (
                            <div
                                key={`${rIndex}-${cIndex}`}
                                onClick={() => onMove(cIndex)}
                                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#faf6f0] border border-[#e6dfd5] flex items-center justify-center cursor-pointer hover:border-[#c4b9a9] hover:bg-[#f6f0e7] transition-all group relative overflow-hidden"
                            >
                                {cell === 0 && !winner && (
                                    <div className={`absolute w-8 h-8 rounded-full opacity-0 group-hover:opacity-20 transition-opacity ${currentPlayer === 1 ? 'bg-[#d96e57]' : 'bg-[#869f88]'}`} />
                                )}

                                {cell === 1 && (
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-[#d96e57] to-[#f49e8a] shadow-cyan-400 transform scale-95 transition-transform duration-300 animate-[drop_0.3s_ease-out]" />
                                )}

                                {cell === 2 && (
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-[#869f88] to-[#acc7ad] shadow-amber-400 transform scale-95 transition-transform duration-300 animate-[drop_0.3s_ease-out]" />
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}