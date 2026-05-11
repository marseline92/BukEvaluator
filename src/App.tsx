/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Calculator, 
  AlertCircle, 
  Camera, 
  TrendingDown, 
  TrendingUp, 
  Info,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

type Condition = 'ideal' | 'good' | 'damaged';

export default function App() {
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [condition, setCondition] = useState<Condition>('good');
  const [isRare, setIsRare] = useState(false);

  const calculations = useMemo(() => {
    if (minPrice === '' || minPrice <= 0) return null;

    const base = minPrice;
    
    // Logic from user:
    // 1. Ideal: base * 0.75
    // 2. Good/Issues: base * 0.60 (0.75 - 0.15)
    // 3. Quick: base * 0.45
    
    const idealPrice = Math.round(base * 0.75);
    const goodPrice = Math.round(base * 0.60);
    const quickPrice = Math.round(base * 0.45);
    
    let suggestedPrice = 0;
    if (condition === 'ideal') suggestedPrice = idealPrice;
    else if (condition === 'good') suggestedPrice = goodPrice;
    else suggestedPrice = Math.round(base * 0.40); // Even lower for true damage

    // Rare bonus logic mentioned by user (can try 160 vs 130-150)
    const rarePrice = Math.round(suggestedPrice * 1.2);

    return {
      idealPrice,
      goodPrice,
      quickPrice,
      suggestedPrice,
      rarePrice,
      minPrice: base
    };
  }, [minPrice, condition]);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#3C322B] font-sans p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="mb-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block p-3 bg-[#8B5E3C]/10 rounded-2xl mb-4"
          >
            <BookOpen className="w-8 h-8 text-[#8B5E3C]" />
          </motion.div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 font-display">Книжковий калькулятор</h1>
          <p className="text-[#6D5D51] max-w-md mx-auto">
            Справедлива оцінка вживаних книг на основі ринкових алгоритмів
          </p>
        </header>

        <div className="grid gap-6">
          {/* Input Section */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-[#EBE5E0]"
          >
            <div className="flex items-center gap-2 mb-6">
              <Calculator className="w-5 h-5 text-[#8B5E3C]" />
              <h2 className="font-semibold text-lg">Вхідні дані</h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#6D5D51] mb-2">
                  Мінімальна ціна нової книги в мережі (грн)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="Приклад: 220"
                    className="w-full px-4 py-3 bg-[#F8F6F4] border-transparent rounded-xl focus:ring-2 focus:ring-[#8B5E3C]/20 focus:border-[#8B5E3C] outline-none transition-all text-lg font-medium"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8B5E3C] font-semibold">₴</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#6D5D51] mb-3">
                  Стан примірника
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <button
                    onClick={() => setCondition('ideal')}
                    className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                      condition === 'ideal' 
                      ? 'border-[#8B5E3C] bg-[#8B5E3C]/5 ring-1 ring-[#8B5E3C]' 
                      : 'border-transparent bg-[#F8F6F4] hover:bg-[#F0EEEB]'
                    }`}
                  >
                    <CheckCircle2 className={`w-5 h-5 mb-1 ${condition === 'ideal' ? 'text-[#8B5E3C]' : 'text-[#6D5D51]'}`} />
                    <span className="text-xs font-semibold">Ідеальний</span>
                    <span className="text-[10px] text-[#6D5D51]">Як з полиці</span>
                  </button>
                  <button
                    onClick={() => setCondition('good')}
                    className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                      condition === 'good' 
                      ? 'border-[#8B5E3C] bg-[#8B5E3C]/5 ring-1 ring-[#8B5E3C]' 
                      : 'border-transparent bg-[#F8F6F4] hover:bg-[#F0EEEB]'
                    }`}
                  >
                    <AlertCircle className={`w-5 h-5 mb-1 ${condition === 'good' ? 'text-[#8B5E3C]' : 'text-[#6D5D51]'}`} />
                    <span className="text-xs font-semibold">З нюансами</span>
                    <span className="text-[10px] text-[#6D5D51]">Побиті кути</span>
                  </button>
                  <button
                    onClick={() => setCondition('damaged')}
                    className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                      condition === 'damaged' 
                      ? 'border-[#8B5E3C] bg-[#8B5E3C]/5 ring-1 ring-[#8B5E3C]' 
                      : 'border-transparent bg-[#F8F6F4] hover:bg-[#F0EEEB]'
                    }`}
                  >
                    <AlertTriangle className={`w-5 h-5 mb-1 ${condition === 'damaged' ? 'text-[#8B5E3C]' : 'text-[#6D5D51]'}`} />
                    <span className="text-xs font-semibold">Помітні вади</span>
                    <span className="text-[10px] text-[#6D5D51]">Потертості/плями</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-[#F8F6F4] rounded-xl">
                <input
                  id="rare"
                  type="checkbox"
                  checked={isRare}
                  onChange={(e) => setIsRare(e.target.checked)}
                  className="w-5 h-5 rounded border-[#8B5E3C] text-[#8B5E3C] focus:ring-[#8B5E3C]"
                />
                <label htmlFor="rare" className="text-sm font-medium cursor-pointer">
                  Популярна книга або дефіцитний наклад
                </label>
              </div>
            </div>
          </motion.section>

          {/* Results Section */}
          <AnimatePresence mode="wait">
            {calculations ? (
              <motion.section 
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#8B5E3C] text-white p-8 rounded-3xl shadow-xl space-y-6"
              >
                <div className="text-center space-y-2">
                  <h3 className="text-white/80 uppercase tracking-widest text-xs font-bold">Справедлива ціна</h3>
                  <div className="text-5xl font-bold">
                    {isRare ? calculations.rarePrice : calculations.suggestedPrice} <span className="text-2xl font-medium opacity-80">грн</span>
                  </div>
                  {isRare && (
                    <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-medium">
                      +20% за дефіцитність
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                    <div className="flex items-center gap-2 mb-1 opacity-70">
                      <TrendingDown className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">Швидкий продаж</span>
                    </div>
                    <div className="text-xl font-bold">{calculations.quickPrice} грн</div>
                  </div>
                  <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                    <div className="flex items-center gap-2 mb-1 opacity-70">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">Максимум (-25%)</span>
                    </div>
                    <div className="text-xl font-bold">{calculations.idealPrice} грн</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/20 space-y-3">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 shrink-0 opacity-80" />
                    <p className="text-sm leading-relaxed opacity-90">
                      {condition === 'ideal' 
                        ? "Ваша ціна — це базовий дисконт 25% за вживаність. Оскільки Ви не магазин, це справедлива плата за відсутність чека." 
                        : "Ви відняли стандартні 25% за вживаність та додаткові 15% за фізичні дефекти (кутики, потертості)."}
                    </p>
                  </div>
                </div>
              </motion.section>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8 text-center border-2 border-dashed border-[#EBE5E0] rounded-3xl text-[#6D5D51]"
              >
                Введіть ринкову ціну нової книги для розрахунку
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tips Section */}
          <section className="bg-white p-6 rounded-3xl shadow-sm border border-[#EBE5E0]">
            <div className="flex items-center gap-2 mb-4">
              <Camera className="w-5 h-5 text-[#8B5E3C]" />
              <h2 className="font-semibold text-lg">Поради для продажу</h2>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm">
                <div className="w-5 h-5 rounded-full bg-[#8B5E3C]/10 flex items-center justify-center shrink-0">
                  <span className="text-[#8B5E3C] font-bold text-[10px]">1</span>
                </div>
                <p><strong>Фото пошкоджень:</strong> Зробіть чітке макро-фото кожного нюансу (кути, корінець). Це знімає всі питання при отриманні.</p>
              </li>
              <li className="flex gap-3 text-sm">
                <div className="w-5 h-5 rounded-full bg-[#8B5E3C]/10 flex items-center justify-center shrink-0">
                  <span className="text-[#8B5E3C] font-bold text-[10px]">2</span>
                </div>
                <p><strong>Торг:</strong> Якщо ставите ціну 160 грн, будьте готові поступитися до 140-150 грн реальному покупцю.</p>
              </li>
              <li className="flex gap-3 text-sm">
                <div className="w-5 h-5 rounded-full bg-[#8B5E3C]/10 flex items-center justify-center shrink-0">
                  <span className="text-[#8B5E3C] font-bold text-[10px]">3</span>
                </div>
                <p><strong>Швидкість:</strong> Для продажу «сьогодні» ставте ціну {calculations ? calculations.quickPrice : 'менше половини'} грн.</p>
              </li>
            </ul>
          </section>
        </div>

        <footer className="mt-12 text-center text-[#6D5D51] text-xs">
          <p>© 2026 Книжковий Оцінювач • З любов'ю до читачів</p>
        </footer>
      </div>
    </div>
  );
}
