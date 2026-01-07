"use client";

import { useState, useEffect, useRef, use } from "react";
import { useAssistants } from "@/hooks/useAssistants";
import { Assistant } from "@/types/assistant";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  Send,
  Globe,
  MessageSquare,
  Loader2,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

/**
 * Array de respuestas predefinidas para el chat simulado.
 * Se selecciona una aleatoriamente cada vez que el asistente responde
 * para dar variedad y hacer que la experiencia sea más realista.
 */
const exampleResponses = [
  "Entendido, ¿en qué más puedo ayudarte?",
  "Esa es una excelente pregunta. Déjame explicarte...",
  "Claro, con gusto te ayudo con eso.",
  "¿Podrías darme más detalles sobre tu consulta?",
  "Perfecto, he registrado esa información.",
  "Entendido, estoy procesando tu solicitud.",
  "Claro, te ayudo con eso.",
  "Esa es una buena pregunta.",
  "Perfecto, puedo ayudarte con eso.",
  "Comprendo, déjame ayudarte.",
];

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function TrainingPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { assistants, isLoading, updateAssistant } = useAssistants();
  const [assistant, setAssistant] = useState<Assistant | null>(null);
  const [rules, setRules] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  /**
   * Busca el asistente correspondiente al ID de la URL.
   * Cuando encuentra el asistente, carga sus datos y reglas en el estado local
   * para que el usuario pueda editarlos.
   */
  useEffect(() => {
    if (!isLoading && assistants.length > 0) {
      const found = assistants.find((a) => a.id === resolvedParams.id);
      if (found) {
        setAssistant(found);
        setRules(found.rules || "");
      }
    }
  }, [assistants, isLoading, resolvedParams.id]);

  /**
   * Scroll automático al final del chat cuando aparecen nuevos mensajes.
   * El delay de 100ms asegura que el DOM se haya actualizado completamente
   * antes de intentar hacer scroll, evitando que se quede a medias.
   */
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (chatEndRef.current) {
        chatEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
    return () => clearTimeout(timeoutId);
  }, [chatMessages, isTyping]);

  /**
   * Guarda las reglas del asistente en LocalStorage.
   * Incluye un pequeño delay artificial (300ms) para dar feedback visual
   * al usuario de que la operación se está procesando, mejorando la UX.
   * El mensaje de éxito se oculta automáticamente después de 3 segundos.
   */
  const handleSaveRules = async () => {
    if (!assistant) return;

    setIsSaving(true);
    setSaveSuccess(false);
    try {
      updateAssistant(assistant.id, { rules });
      // Delay para feedback visual: hace que el usuario sienta que algo está pasando
      await new Promise((resolve) => setTimeout(resolve, 300));
      setIsSaving(false);
      setSaveSuccess(true);
      // Auto-ocultar el mensaje de éxito después de 3 segundos
      setTimeout(() => {
        setSaveSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Error al guardar reglas:", error);
      setIsSaving(false);
    }
  };

  /**
   * Maneja el envío de mensajes en el chat simulado.
   * 
   * El delay de 1.5 segundos antes de responder tiene dos propósitos:
   * 1. Simula el tiempo de procesamiento de una IA real
   * 2. Permite que el usuario vea el indicador "escribiendo" y sienta
   *    que la IA está pensando, mejorando la experiencia de usuario
   * 
   * La respuesta se selecciona aleatoriamente del array para dar variedad.
   */
  const handleSendMessage = () => {
    if (!inputMessage.trim() || !assistant) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}-${Math.random()}`,
      text: inputMessage.trim(),
      isUser: true,
      timestamp: new Date(),
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Delay de 1.5s para simular procesamiento de IA y mostrar indicador de escritura
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * exampleResponses.length);
      const randomResponse = exampleResponses[randomIndex];
      
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}-${Math.random()}`,
        text: randomResponse,
        isUser: false,
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  /**
   * Maneja el envío de mensajes con Enter.
   * Shift+Enter permite crear una nueva línea en lugar de enviar.
   */
  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0f1a]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-[#22d3ee]" />
          <p className="text-gray-300">Cargando asistente...</p>
        </div>
      </div>
    );
  }

  if (!assistant) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0f1a]">
        <div className="flex flex-col items-center gap-4 rounded-lg border border-[#22d3ee]/20 bg-[#161b2c] p-8">
          <AlertCircle className="h-12 w-12 text-[#f43f5e]" />
          <h2 className="text-xl font-semibold text-white">
            Asistente no encontrado
          </h2>
          <p className="text-gray-300">
            El asistente con ID "{resolvedParams.id}" no existe.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] px-4 py-2 text-sm font-medium text-white transition-all hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:scale-105"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header con información del asistente */}
        <div className="mb-6">
          <Link
            href="/"
            className="mb-4 inline-flex items-center gap-2 text-sm text-gray-300 transition-colors hover:text-[#22d3ee]"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a asistentes
          </Link>
          <div className="rounded-lg border border-[#22d3ee]/20 bg-[#161b2c] p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-[#f43f5e]">
                  {assistant.name}
                </h1>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#22d3ee]/10 border border-[#22d3ee]/30 px-3 py-1 text-xs font-medium text-[#22d3ee] backdrop-blur-sm">
                    <Globe className="h-3 w-3" />
                    {assistant.language}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#f43f5e]/10 border border-[#f43f5e]/30 px-3 py-1 text-xs font-medium text-[#f43f5e] backdrop-blur-sm">
                    <MessageSquare className="h-3 w-3" />
                    {assistant.tone}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-medium text-gray-300 backdrop-blur-sm">
                    Audio: {assistant.audioEnabled ? "Habilitado" : "Deshabilitado"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Diseño de dos columnas */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Columna izquierda: Área de Entrenamiento */}
          <div className="rounded-lg border border-[#22d3ee]/20 bg-[#161b2c]">
            <div className="border-b border-[#22d3ee]/20 px-6 py-4">
              <h2 className="text-lg font-semibold text-white">
                Entrenamiento
              </h2>
              <p className="mt-1 text-sm text-gray-300">
                Edita las reglas e instrucciones del asistente
              </p>
            </div>
            <div className="p-6">
              <label
                htmlFor="rules"
                className="mb-2 block text-sm font-medium text-white"
              >
                Reglas del Asistente
              </label>
              <textarea
                id="rules"
                value={rules}
                onChange={(e) => setRules(e.target.value)}
                rows={12}
                className="w-full rounded-lg border border-[#22d3ee]/30 bg-[#0a0f1a] px-4 py-3 text-sm text-white transition-all focus:border-[#22d3ee] focus:outline-none focus:ring-2 focus:ring-[#22d3ee]/50"
                placeholder="Escribe las reglas o instrucciones para el asistente..."
              />
              {saveSuccess && (
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#22d3ee]/10 border border-[#22d3ee]/30 px-4 py-2 text-sm text-[#22d3ee]">
                  <CheckCircle className="h-4 w-4" />
                  <span>¡Entrenamiento guardado exitosamente!</span>
                </div>
              )}
              <button
                onClick={handleSaveRules}
                disabled={isSaving}
                className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white transition-all focus:outline-none focus:ring-2 focus:ring-[#22d3ee] focus:ring-offset-2 focus:ring-offset-[#161b2c] ${
                  isSaving
                    ? "cursor-not-allowed bg-white/10 opacity-50"
                    : "bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:scale-105"
                }`}
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Guardando...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Guardar
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Columna derecha: Chat Simulado */}
          <div className="flex flex-col rounded-lg border border-[#22d3ee]/20 bg-[#161b2c]">
            <div className="border-b border-[#22d3ee]/20 px-6 py-4">
              <h2 className="text-lg font-semibold text-white">
                Chat de Prueba
              </h2>
              <p className="mt-1 text-sm text-gray-300">
                Prueba cómo responde el asistente
              </p>
            </div>

            {/* Área de mensajes */}
            <div
              ref={messagesContainerRef}
              className="flex-1 space-y-4 overflow-y-auto p-6"
              style={{ maxHeight: "500px" }}
            >
              {chatMessages.length === 0 ? (
                <div className="flex h-full items-center justify-center">
                  <p className="text-center text-sm text-gray-400">
                    No hay mensajes aún. Envía un mensaje para comenzar.
                  </p>
                </div>
              ) : (
                <>
                  {chatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.isUser ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg px-4 py-2 ${
                          message.isUser
                            ? "bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] text-white shadow-[0_0_10px_rgba(34,211,238,0.3)]"
                            : "bg-[#0a0f1a] border border-[#22d3ee]/20 text-white"
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p
                          className={`mt-1 text-xs ${
                            message.isUser
                              ? "text-[#22d3ee]/80"
                              : "text-gray-400"
                          }`}
                        >
                          {message.timestamp.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="rounded-lg bg-[#0a0f1a] border border-[#22d3ee]/20 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-300">
                            El asistente está escribiendo
                          </span>
                          <div className="flex gap-1">
                            <div className="h-1.5 w-1.5 rounded-full bg-[#22d3ee] animate-typing [animation-delay:0s]"></div>
                            <div className="h-1.5 w-1.5 rounded-full bg-[#22d3ee] animate-typing [animation-delay:0.2s]"></div>
                            <div className="h-1.5 w-1.5 rounded-full bg-[#22d3ee] animate-typing [animation-delay:0.4s]"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </>
              )}
            </div>

            {/* Input de mensaje */}
            <div className="border-t border-[#22d3ee]/20 p-4">
              <div className="flex gap-2">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Escribe un mensaje..."
                  rows={2}
                  className="flex-1 resize-none rounded-lg border border-[#22d3ee]/30 bg-[#0a0f1a] px-4 py-2 text-sm text-white transition-all focus:border-[#22d3ee] focus:outline-none focus:ring-2 focus:ring-[#22d3ee]/50"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className={`flex items-center justify-center rounded-lg px-4 py-2 text-white transition-all focus:outline-none focus:ring-2 focus:ring-[#22d3ee] focus:ring-offset-2 focus:ring-offset-[#161b2c] ${
                    !inputMessage.trim() || isTyping
                      ? "cursor-not-allowed bg-white/10 opacity-50"
                      : "bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:scale-105"
                  }`}
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
