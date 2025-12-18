
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Section, SectionHeader, Card, Button } from './Shared';
import { Sparkles, Send, Bot, AlertCircle, Trash2, MessageSquare, ChevronDown, User, BrainCircuit } from 'lucide-react';

const SUGGESTED_QUESTIONS = [
  "كيف أحصل على إعفاء طبي؟",
  "ما هي شروط تحسين تقرير سمة؟",
  "أريد جدولة قروض مبعثرة",
  "كيف أتواصل مع مستشار بشري؟"
];

const AiAssistant: React.FC<{ floating?: boolean; onClose?: () => void }> = ({ floating = false, onClose }) => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleAsk = async (textToAsk: string = query) => {
    if (!textToAsk.trim()) return;

    const userMessage = textToAsk;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setQuery('');
    setLoading(true);
    setError('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const systemInstruction = `
        أنت "مستشار ريفانس الذكي"، خبير مالي رفيع المستوى لمنصة "ريفانس المالية".
        
        شخصيتك:
        - مهني جداً، ودود، مطمئن، ومختص.
        - تتحدث بلهجة سعودية بيضاء أو لغة عربية فصحى بسيطة.
        
        مهامك:
        1. تقديم نصائح حول: التمويل الشخصي، العقاري، معالجة الديون، تحسين سجل سمة، وطلبات الإعفاء.
        2. الإجابة بناءً على لوائح البنك المركزي السعودي (SAMA).
        3. إذا سأل المستخدم عن إعفاء طبي، وجهه لأهمية التقارير الطبية المعتمدة ومبادرة ريفانس (تنتهي في 5 يناير 2026).
        4. شجع المستخدم دائماً على البدء بالخدمة عبر الموقع أو التواصل واتساب (966125911227).
        
        ممنوعات:
        - لا تقدم وعوداً مالية قاطعة (دائماً قل "تخضع للدراسة").
        - لا تطلب أرقاماً سرية أو بيانات بنكية حساسة.
      `;

      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const responseText = result.text || 'عذراً، واجهت صعوبة في معالجة طلبك حالياً.';
      setMessages(prev => [...prev, { role: 'bot', text: responseText }]);

    } catch (err) {
      console.error(err);
      setError('حدث خطأ في الاتصال بالمساعد الذكي. حاول مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError('');
  };

  const ChatLayout = (
    <div className={`flex flex-col h-full bg-white dark:bg-[#0f0216] transition-colors duration-300 ${floating ? '' : 'min-h-[500px]'}`}>
      {/* Chat Header */}
      <div className="p-4 border-b border-gold/20 bg-brand text-gold flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30">
            <BrainCircuit size={18} />
          </div>
          <div>
            <h3 className="text-[14px] font-bold">مستشار ريفانس الذكي</h3>
            <span className="text-[10px] text-gold/60">متصل الآن - مدعوم بـ AI</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {messages.length > 0 && (
            <button onClick={clearChat} className="p-2 text-gold/60 hover:text-red-400 transition-colors" title="مسح المحادثة">
              <Trash2 size={16} />
            </button>
          )}
          {floating && (
            <button onClick={onClose} className="p-2 text-gold/60 hover:text-white">
              <ChevronDown size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
            <div className="w-16 h-16 bg-gold/5 rounded-full flex items-center justify-center text-gold animate-pulse">
               <Bot size={32} />
            </div>
            <div>
              <h4 className="text-[15px] font-bold text-brand dark:text-gold">كيف يمكنني مساعدتك مالياً اليوم؟</h4>
              <p className="text-[12px] text-muted dark:text-gray-400 mt-1">يمكنك الاستفسار عن المديونيات، الإعفاءات، أو تحسين سجلك الائتماني.</p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center pt-2">
              {SUGGESTED_QUESTIONS.map((q, i) => (
                <button key={i} onClick={() => handleAsk(q)} className="text-[11px] px-3 py-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gold/20 text-brand dark:text-gray-300 hover:bg-gold/10 transition-colors">
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'} animate-in fade-in slide-in-from-bottom-2`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-[13px] leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-gold-gradient text-brand font-medium rounded-tr-none' 
                : 'bg-gray-100 dark:bg-white/10 text-brand dark:text-white rounded-tl-none border border-gray-200 dark:border-white/5'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-end animate-pulse">
            <div className="bg-gray-100 dark:bg-white/10 p-3 rounded-2xl rounded-tl-none flex gap-1">
              <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce"></span>
            </div>
          </div>
        )}

        {error && (
          <div className="p-3 bg-red-50 text-red-600 rounded-xl text-[12px] flex items-center gap-2 border border-red-100">
            <AlertCircle size={14} />
            {error}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gold/10 bg-gray-50/50 dark:bg-white/5">
        <div className="relative">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleAsk();
              }
            }}
            placeholder="اكتب استفسارك المالي هنا..."
            className="w-full bg-white dark:bg-black/40 border border-gold/30 rounded-[18px] p-3 pl-[50px] text-[13px] text-brand dark:text-white focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 min-h-[50px] max-h-[120px] resize-none transition-all"
            rows={1}
          />
          <button 
            onClick={() => handleAsk()}
            disabled={loading || !query.trim()}
            className="absolute left-2 bottom-2 w-9 h-9 rounded-full bg-brand text-gold flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-md"
          >
            <Send size={16} className="ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  );

  if (floating) return ChatLayout;

  return (
    <Section id="ai-assistant">
      <Card className="!p-0 border-gold shadow-[0_0_20px_rgba(199,169,105,0.1)] overflow-hidden rounded-[24px]">
        {ChatLayout}
      </Card>
    </Section>
  );
};

export default AiAssistant;
