
import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { getAiMentorResponse } from '../services/geminiService';
import MentorIcon from './icons/MentorIcon';

const AiMentor: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { role: 'model', text: 'Hello! I am your LifeLearn AI Mentor. How can I help you learn today?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        setError(null);

        try {
            const response = await getAiMentorResponse(input);
            const modelMessage: ChatMessage = { role: 'model', text: response };
            setMessages(prev => [...prev, modelMessage]);
        } catch (err: any) {
            setError(err.message || 'Failed to get response from AI Mentor.');
            const errorMessage: ChatMessage = { role: 'model', text: 'Sorry, I ran into a problem. Please try again.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="flex flex-col h-full max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-dark-text-primary mb-4">AI Mentor</h1>
            <div className="flex-1 overflow-y-auto bg-dark-card p-4 rounded-t-lg space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                        {msg.role === 'model' && <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center flex-shrink-0"><MentorIcon className="w-5 h-5 text-white"/></div>}
                        <div className={`max-w-md lg:max-w-lg p-3 rounded-xl ${msg.role === 'user' ? 'bg-brand-primary text-white' : 'bg-dark-border text-dark-text-primary'}`}>
                           <div className="prose prose-invert prose-sm" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }} />
                        </div>
                    </div>
                ))}
                {isLoading && (
                     <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center flex-shrink-0"><MentorIcon className="w-5 h-5 text-white"/></div>
                        <div className="max-w-md lg:max-w-lg p-3 rounded-xl bg-dark-border text-dark-text-primary">
                            <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-75"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></div>
                            </div>
                        </div>
                    </div>
                )}
                 {error && <p className="text-red-500 text-center">{error}</p>}
                <div ref={chatEndRef} />
            </div>
            <div className="bg-dark-card p-4 rounded-b-lg border-t border-dark-border">
                <div className="flex items-center bg-dark-border rounded-lg">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask me anything about STEM..."
                        className="flex-1 bg-transparent p-3 focus:outline-none text-dark-text-primary"
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleSend}
                        disabled={isLoading || !input.trim()}
                        className="p-3 text-white bg-brand-primary rounded-lg m-1 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AiMentor;
