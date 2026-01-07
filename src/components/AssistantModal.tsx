"use client";

import { useState, useEffect } from "react";
import { Assistant, Language, Tone } from "@/types/assistant";
import { useAssistants } from "@/hooks/useAssistants";
import { X, ChevronLeft, ChevronRight, Save } from "lucide-react";

interface AssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  assistant?: Assistant | null;
}

export default function AssistantModal({
  isOpen,
  onClose,
  assistant,
}: AssistantModalProps) {
  const { addAssistant, updateAssistant } = useAssistants();
  const [step, setStep] = useState(1);

  // Estado del formulario
  const [name, setName] = useState("");
  const [language, setLanguage] = useState<Language>("Español");
  const [tone, setTone] = useState<Tone>("Formal");
  const [short, setShort] = useState<number>(0);
  const [medium, setMedium] = useState<number>(0);
  const [long, setLong] = useState<number>(0);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [rules, setRules] = useState("");

  /**
   * Estados para manejar errores de validación.
   * Se muestran en tiempo real mientras el usuario completa el formulario.
   */
  const [nameError, setNameError] = useState("");
  const [percentageError, setPercentageError] = useState("");

  /**
   * Inicializa el formulario cuando se abre el modal o cambia el asistente a editar.
   * Si hay un asistente, rellena los campos (modo edición).
   * Si no hay asistente, resetea todo (modo creación).
   */
  useEffect(() => {
    if (isOpen) {
      if (assistant) {
        // Modo edición
        setName(assistant.name);
        setLanguage(assistant.language);
        setTone(assistant.tone);
        setShort(assistant.responseLength.short);
        setMedium(assistant.responseLength.medium);
        setLong(assistant.responseLength.long);
        setAudioEnabled(assistant.audioEnabled);
        setRules(assistant.rules || "");
      } else {
        // Modo creación - resetear formulario
        setName("");
        setLanguage("Español");
        setTone("Formal");
        setShort(0);
        setMedium(0);
        setLong(0);
        setAudioEnabled(false);
        setRules("");
      }
      setStep(1);
      setNameError("");
      setPercentageError("");
    }
  }, [isOpen, assistant]);

  /**
   * Valida que el nombre tenga al menos 3 caracteres.
   * Esta validación evita nombres vacíos o demasiado cortos que no sean útiles.
   * 
   * @returns {boolean} true si el nombre es válido, false en caso contrario
   */
  const validateName = (): boolean => {
    if (name.trim().length < 3) {
      setNameError("El nombre debe tener al menos 3 caracteres");
      return false;
    }
    setNameError("");
    return true;
  };

  /**
   * Valida que la suma de los porcentajes sea exactamente 100%.
   * 
   * Esta validación es crítica porque los porcentajes representan la distribución
   * de probabilidades de respuesta (cortas, medias, largas). Si no suman 100%,
   * la distribución no sería válida matemáticamente.
   * 
   * El mensaje de error muestra la suma actual para ayudar al usuario a corregirla.
   * 
   * @returns {boolean} true si la suma es 100%, false en caso contrario
   */
  const validatePercentages = (): boolean => {
    const sum = short + medium + long;
    if (sum !== 100) {
      setPercentageError(
        `La suma de los porcentajes debe ser exactamente 100%. Actual: ${sum}%`
      );
      return false;
    }
    setPercentageError("");
    return true;
  };

  /**
   * Avanza al paso 2 solo si el nombre es válido.
   * Esto previene que el usuario avance con datos inválidos.
   */
  const handleNext = () => {
    if (validateName()) {
      setStep(2);
    }
  };

  /**
   * Vuelve al paso 1 y limpia el error de porcentajes
   * para que no se muestre cuando el usuario regrese.
   */
  const handleBack = () => {
    setStep(1);
    setPercentageError("");
  };

  /**
   * Guarda el asistente (crea o actualiza según corresponda).
   * 
   * Valida tanto el nombre como los porcentajes antes de guardar.
   * Si alguna validación falla, no guarda y muestra el error correspondiente.
   * 
   * El campo rules tiene un valor por defecto si está vacío para evitar
   * que quede undefined en el objeto.
   */
  const handleSave = () => {
    if (!validateName() || !validatePercentages()) {
      // Si estamos en el paso 1, no podemos guardar
      if (step === 1) {
        return;
      }
      // Si estamos en el paso 2, validar todo
      return;
    }

    const assistantData: Omit<Assistant, "id"> = {
      name: name.trim(),
      language,
      tone,
      responseLength: {
        short,
        medium,
        long,
      },
      audioEnabled,
      rules: rules.trim() || "Sin reglas específicas",
    };

    if (assistant) {
      // Editar
      updateAssistant(assistant.id, assistantData);
    } else {
      // Crear
      addAssistant(assistantData);
    }

    onClose();
  };

  if (!isOpen) return null;

  const sum = short + medium + long;
  const isPercentageValid = sum === 100;
  const isNameValid = name.trim().length >= 3;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-50 w-full max-w-2xl rounded-lg border border-[#22d3ee]/20 bg-[#161b2c] shadow-[0_0_30px_rgba(34,211,238,0.2)] animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#22d3ee]/20 px-6 py-4">
          <h2 className="text-xl font-semibold text-[#f43f5e]">
            {assistant ? "Editar Asistente" : "Crear Asistente"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-[#22d3ee]/10 hover:text-[#22d3ee]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Indicador de pasos */}
        <div className="border-b border-[#22d3ee]/20 px-6 py-4">
          <div className="flex items-center justify-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 ${
                step >= 1
                  ? "bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] text-white shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                  : "bg-white/10 text-gray-400 border border-white/20"
              }`}
            >
              1
            </div>
            <div
              className={`h-1 w-16 transition-all duration-300 ${
                step >= 2
                  ? "bg-gradient-to-r from-[#22d3ee] to-[#06b6d4]"
                  : "bg-white/10"
              }`}
            />
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 ${
                step >= 2
                  ? "bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] text-white shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                  : "bg-white/10 text-gray-400 border border-white/20"
              }`}
            >
              2
            </div>
          </div>
          <p className="mt-2 text-center text-sm text-gray-300">
            {step === 1 ? "Datos Básicos" : "Configuración"}
          </p>
        </div>

        {/* Contenido del formulario */}
        <div className="max-h-[60vh] overflow-y-auto px-6 py-6 relative">
          {step === 1 ? (
            <div key="step-1" className="space-y-6 animate-slide-in-right">
              {/* Nombre */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Nombre del Asistente *
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError) validateName();
                  }}
                  onBlur={validateName}
                  className={`w-full rounded-lg border bg-[#0a0f1a] px-4 py-2.5 text-sm text-white transition-all focus:outline-none focus:ring-2 ${
                    nameError
                      ? "border-[#f43f5e] focus:border-[#f43f5e] focus:ring-[#f43f5e]/50"
                      : "border-[#22d3ee]/30 focus:border-[#22d3ee] focus:ring-[#22d3ee]/50"
                  }`}
                  placeholder="Ej: Asistente de Ventas"
                />
                {nameError && (
                  <p className="mt-1 text-sm text-[#f43f5e]">
                    {nameError}
                  </p>
                )}
                {!nameError && name && (
                  <p className="mt-1 text-xs text-gray-400">
                    Mínimo 3 caracteres
                  </p>
                )}
              </div>

              {/* Idioma */}
              <div>
                <label
                  htmlFor="language"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Idioma *
                </label>
                <select
                  id="language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="w-full rounded-lg border border-[#22d3ee]/30 bg-[#0a0f1a] px-4 py-2.5 text-sm text-white transition-all focus:border-[#22d3ee] focus:outline-none focus:ring-2 focus:ring-[#22d3ee]/50"
                >
                  <option value="Español" className="bg-[#0a0f1a]">Español</option>
                  <option value="Inglés" className="bg-[#0a0f1a]">Inglés</option>
                  <option value="Portugués" className="bg-[#0a0f1a]">Portugués</option>
                </select>
              </div>

              {/* Tono */}
              <div>
                <label
                  htmlFor="tone"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Tono *
                </label>
                <select
                  id="tone"
                  value={tone}
                  onChange={(e) => setTone(e.target.value as Tone)}
                  className="w-full rounded-lg border border-[#22d3ee]/30 bg-[#0a0f1a] px-4 py-2.5 text-sm text-white transition-all focus:border-[#22d3ee] focus:outline-none focus:ring-2 focus:ring-[#22d3ee]/50"
                >
                  <option value="Formal" className="bg-[#0a0f1a]">Formal</option>
                  <option value="Casual" className="bg-[#0a0f1a]">Casual</option>
                  <option value="Profesional" className="bg-[#0a0f1a]">Profesional</option>
                  <option value="Amigable" className="bg-[#0a0f1a]">Amigable</option>
                </select>
              </div>
            </div>
          ) : (
            <div key="step-2" className="space-y-6 animate-slide-in-left">
              {/* Porcentajes */}
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Porcentajes de Respuesta *
                </label>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="short"
                      className="mb-1 block text-xs text-gray-300"
                    >
                      Cortas (%)
                    </label>
                    <input
                      type="number"
                      id="short"
                      min="0"
                      max="100"
                      value={short}
                      onChange={(e) => {
                        // Limitar el valor entre 0 y 100 para evitar valores inválidos
                        const value = parseInt(e.target.value) || 0;
                        setShort(Math.max(0, Math.min(100, value)));
                        // Si ya hay un error, revalidar en tiempo real mientras escribe
                        if (percentageError) validatePercentages();
                      }}
                      onBlur={validatePercentages}
                      className={`w-full rounded-lg border bg-[#0a0f1a] px-4 py-2.5 text-sm text-white transition-all focus:outline-none focus:ring-2 ${
                        percentageError
                          ? "border-[#f43f5e] focus:border-[#f43f5e] focus:ring-[#f43f5e]/50"
                          : "border-[#22d3ee]/30 focus:border-[#22d3ee] focus:ring-[#22d3ee]/50"
                      }`}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="medium"
                      className="mb-1 block text-xs text-gray-300"
                    >
                      Medias (%)
                    </label>
                    <input
                      type="number"
                      id="medium"
                      min="0"
                      max="100"
                      value={medium}
                      onChange={(e) => {
                        const value = parseInt(e.target.value) || 0;
                        setMedium(Math.max(0, Math.min(100, value)));
                        if (percentageError) validatePercentages();
                      }}
                      onBlur={validatePercentages}
                      className={`w-full rounded-lg border bg-[#0a0f1a] px-4 py-2.5 text-sm text-white transition-all focus:outline-none focus:ring-2 ${
                        percentageError
                          ? "border-[#f43f5e] focus:border-[#f43f5e] focus:ring-[#f43f5e]/50"
                          : "border-[#22d3ee]/30 focus:border-[#22d3ee] focus:ring-[#22d3ee]/50"
                      }`}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="long"
                      className="mb-1 block text-xs text-gray-300"
                    >
                      Largas (%)
                    </label>
                    <input
                      type="number"
                      id="long"
                      min="0"
                      max="100"
                      value={long}
                      onChange={(e) => {
                        const value = parseInt(e.target.value) || 0;
                        setLong(Math.max(0, Math.min(100, value)));
                        if (percentageError) validatePercentages();
                      }}
                      onBlur={validatePercentages}
                      className={`w-full rounded-lg border bg-[#0a0f1a] px-4 py-2.5 text-sm text-white transition-all focus:outline-none focus:ring-2 ${
                        percentageError
                          ? "border-[#f43f5e] focus:border-[#f43f5e] focus:ring-[#f43f5e]/50"
                          : "border-[#22d3ee]/30 focus:border-[#22d3ee] focus:ring-[#22d3ee]/50"
                      }`}
                    />
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    {percentageError && (
                      <p className="text-sm text-[#f43f5e] animate-shake">
                        {percentageError}
                      </p>
                    )}
                    {!percentageError && (
                      <p className="text-xs text-gray-400">
                        Suma total: {sum}%
                      </p>
                    )}
                  </div>
                  {isPercentageValid && (
                    <span className="text-xs font-medium text-[#22d3ee]">
                      ✓ Válido
                    </span>
                  )}
                </div>
              </div>

              {/* Audio */}
              <div>
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={audioEnabled}
                    onChange={(e) => setAudioEnabled(e.target.checked)}
                    className="h-4 w-4 rounded border-[#22d3ee]/30 bg-[#0a0f1a] text-[#22d3ee] focus:ring-2 focus:ring-[#22d3ee]/50"
                  />
                  <span className="text-sm font-medium text-white">
                    Habilitar audio
                  </span>
                </label>
              </div>

              {/* Reglas (campo adicional para completar el tipo Assistant) */}
              <div>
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
                  rows={4}
                  className="w-full rounded-lg border border-[#22d3ee]/30 bg-[#0a0f1a] px-4 py-2.5 text-sm text-white transition-all focus:border-[#22d3ee] focus:outline-none focus:ring-2 focus:ring-[#22d3ee]/50"
                  placeholder="Escribe las reglas o instrucciones para el asistente..."
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer con botones */}
        <div className="flex items-center justify-between border-t border-[#22d3ee]/20 px-6 py-4">
          <div>
            {step === 2 && (
              <button
                onClick={handleBack}
                className="inline-flex items-center gap-2 rounded-lg border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-4 py-2 text-sm font-medium text-[#22d3ee] transition-all hover:bg-[#22d3ee]/20 hover:border-[#22d3ee]/50 focus:outline-none focus:ring-2 focus:ring-[#22d3ee] focus:ring-offset-2 focus:ring-offset-[#161b2c]"
              >
                <ChevronLeft className="h-4 w-4" />
                Atrás
              </button>
            )}
          </div>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-gray-300 transition-all hover:bg-white/10 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 focus:ring-offset-2 focus:ring-offset-[#161b2c]"
            >
              Cancelar
            </button>
            {step === 1 ? (
              <button
                onClick={handleNext}
                disabled={!isNameValid}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-all focus:outline-none focus:ring-2 focus:ring-[#22d3ee] focus:ring-offset-2 focus:ring-offset-[#161b2c] ${
                  isNameValid
                    ? "bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:scale-105"
                    : "cursor-not-allowed bg-white/10 opacity-50"
                }`}
              >
                Siguiente
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={handleSave}
                disabled={!isNameValid || !isPercentageValid}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-all focus:outline-none focus:ring-2 focus:ring-[#22d3ee] focus:ring-offset-2 focus:ring-offset-[#161b2c] ${
                  isNameValid && isPercentageValid
                    ? "bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:scale-105"
                    : "cursor-not-allowed bg-white/10 opacity-50"
                }`}
              >
                <Save className="h-4 w-4" />
                Guardar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
