'use client';

import { useEffect, useRef, useState } from 'react';
import { Bot, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchChatbotFAQs, type ChatbotFAQ } from '@/services/chatbot.service';

interface SelectedQuestion extends ChatbotFAQ {
  id: number;
  isTyping: boolean;
}

const QUESTIONS_PER_PAGE = 4;
const TYPING_DELAY = 1500;

export default function ChatbotWidget() {
  // const [isOpen, setIsOpen] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [faqs, setFaqs] = useState<ChatbotFAQ[]>([]);
  const [selectedQuestions, setSelectedQuestions] = useState<SelectedQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);

  // Refs
  const chatbotRef = useRef<HTMLElement>(null);
  const floatingButtonRef = useRef<HTMLButtonElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const typingTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Fetch chatbot FAQs
  useEffect(() => {
    let isActive = true;

    setIsLoading(true);
    setErrorMessage('');

    fetchChatbotFAQs()
      .then((questions) => {
        if (!isActive) return;

        setFaqs(questions);
        setCurrentPage(0);
      })
      .catch((error: unknown) => {
        if (!isActive) return;

        setErrorMessage(
          error instanceof Error ? error.message : 'Unable to load chatbot questions.',
        );
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [retryCount]);

  // Close chatbot when clicking outside
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target;

      if (!(target instanceof Node)) return;

      const clickedInsideChatbot = chatbotRef.current?.contains(target);

      const clickedFloatingButton = floatingButtonRef.current?.contains(target);

      if (!clickedInsideChatbot && !clickedFloatingButton) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  // Clear typing timers on component unmount
  useEffect(() => {
    return () => {
      typingTimersRef.current.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  // Automatically scroll to the latest message
  useEffect(() => {
    if (!isOpen) return;

    const messagesContainer = messagesRef.current;

    if (messagesContainer) {
      messagesContainer.scrollTo({
        top: messagesContainer.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [selectedQuestions, isOpen]);

  const totalPages = Math.ceil(faqs.length / QUESTIONS_PER_PAGE);

  const visibleFAQs = faqs.slice(
    currentPage * QUESTIONS_PER_PAGE,
    currentPage * QUESTIONS_PER_PAGE + QUESTIONS_PER_PAGE,
  );

  // Select FAQ question and show typing animation
  function selectQuestion(faq: ChatbotFAQ) {
    const questionId = Date.now() + Math.random();

    setSelectedQuestions((questions) => [
      ...questions,
      {
        ...faq,
        id: questionId,
        isTyping: true,
      },
    ]);

    const timer = setTimeout(() => {
      setSelectedQuestions((questions) =>
        questions.map((item) => (item.id === questionId ? { ...item, isTyping: false } : item)),
      );

      typingTimersRef.current = typingTimersRef.current.filter(
        (existingTimer) => existingTimer !== timer,
      );
    }, TYPING_DELAY);

    typingTimersRef.current.push(timer);
  }

  // Previous FAQ page
  function previousPage() {
    setCurrentPage((page) => Math.max(0, page - 1));
  }

  // Next FAQ page
  function nextPage() {
    setCurrentPage((page) => Math.min(totalPages - 1, page + 1));
  }

  return (
    <>
      {/* CHATBOT PANEL */}
      {isOpen && (
        <section ref={chatbotRef} aria-label="DCCAI World Assistant" className="chatbot-panel">
          {/* HEADER */}
          <header className="chatbot-header">
            <div className="chatbot-header-content">
              <div className="chatbot-header-icon">
                <Bot size={22} strokeWidth={2.2} />
              </div>

              <div className="chatbot-header-text">
                <h2>DCCAI World Assistant</h2>
                <p>How can we help?</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="chatbot-close-btn"
            >
              <X size={19} />
            </button>
          </header>

          {/* CHAT MESSAGES */}
          <div
            ref={messagesRef}
            className="chatbot-messages"
            aria-live="polite"
            aria-relevant="additions"
          >
            {/* WELCOME MESSAGE */}
            <div className="chatbot-message-row">
              <div className="chatbot-avatar">
                <Bot size={16} />
              </div>

              <div className="chatbot-message chatbot-bot-message">
                Hi! Welcome to DCCAI World. How can we help you today?
              </div>
            </div>

            {/* SELECTED QUESTIONS AND ANSWERS */}
            {selectedQuestions.map((item) => (
              <div key={item.id} className="chatbot-conversation">
                {/* USER QUESTION */}
                <div className="chatbot-user-message">{item.question}</div>

                {/* BOT ANSWER */}
                <div className="chatbot-message-row">
                  <div className="chatbot-avatar">
                    <Bot size={16} />
                  </div>

                  {item.isTyping ? (
                    <div
                      className="chatbot-message chatbot-bot-message chatbot-typing"
                      aria-label="Assistant is typing"
                    >
                      <span className="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                      </span>
                    </div>
                  ) : (
                    <div className="chatbot-message chatbot-bot-message">{item.answer}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* QUICK QUESTIONS */}
          <footer className="chatbot-footer">
            <div className="chatbot-questions-heading">
              <h3>Quick Questions</h3>

              <div className="chatbot-navigation">
                <button
                  type="button"
                  onClick={previousPage}
                  disabled={currentPage === 0 || totalPages <= 1}
                  aria-label="Previous questions"
                  className="chatbot-nav-btn"
                >
                  <ChevronLeft size={17} />
                </button>

                <button
                  type="button"
                  onClick={nextPage}
                  disabled={currentPage >= totalPages - 1 || totalPages <= 1}
                  aria-label="Next questions"
                  className="chatbot-nav-btn"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>

            {isLoading ? (
              <div className="chatbot-status">Loading questions...</div>
            ) : errorMessage ? (
              <div className="chatbot-error">
                <p role="alert">{errorMessage}</p>

                <button type="button" onClick={() => setRetryCount((count) => count + 1)}>
                  Retry
                </button>
              </div>
            ) : faqs.length === 0 ? (
              <p className="chatbot-status">No questions available.</p>
            ) : (
              <div className="chatbot-questions-grid">
                {visibleFAQs.map((faq, index) => (
                  <button
                    key={`${currentPage}-${faq.question}-${index}`}
                    type="button"
                    onClick={() => selectQuestion(faq)}
                    className="chatbot-question-btn"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            )}
          </footer>
        </section>
      )}

      {/* FLOATING CHATBOT BUTTON */}
      <button
        ref={floatingButtonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
        aria-expanded={isOpen}
        className="chatbot-floating-btn"
      >
        <Bot size={25} />
      </button>
    </>
  );
}
