"use client";

import { useState } from "react";
import { useAssistants } from "@/hooks/useAssistants";
import { Assistant } from "@/types/assistant";
import AssistantModal from "@/components/AssistantModal";
import Link from "next/link";
import {
  Plus,
  Edit,
  Trash2,
  GraduationCap,
  Globe,
  MessageSquare,
  Loader2,
  Rocket,
  BarChart,
  LayoutGrid,
  List,
} from "lucide-react";

/**
 * Retorna las clases CSS para el badge de idioma según el estilo Cyberpunk.
 * Cada idioma tiene un color neón distintivo para facilitar la identificación visual.
 */
const getLanguageBadgeColor = (language: Assistant["language"]) => {
  switch (language) {
    case "Español":
      return "bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/30";
    case "Inglés":
      return "bg-[#f43f5e]/10 text-[#f43f5e] border border-[#f43f5e]/30";
    case "Portugués":
      return "bg-[#a855f7]/10 text-[#a855f7] border border-[#a855f7]/30";
    default:
      return "bg-white/10 text-white border border-white/20";
  }
};

/**
 * Retorna las clases CSS para el badge de tono según el estilo Cyberpunk.
 * Los colores ayudan a diferenciar visualmente el tipo de comunicación del asistente.
 */
const getToneBadgeColor = (tone: Assistant["tone"]) => {
  switch (tone) {
    case "Formal":
      return "bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/30";
    case "Profesional":
      return "bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/30";
    case "Casual":
      return "bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/30";
    case "Amigable":
      return "bg-[#f43f5e]/10 text-[#f43f5e] border border-[#f43f5e]/30";
    default:
      return "bg-white/10 text-white border border-white/20";
  }
};

export default function Home() {
  const { assistants, isLoading, deleteAssistant } = useAssistants();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAssistant, setEditingAssistant] = useState<Assistant | null>(
    null
  );
  /**
   * Estado que controla el modo de visualización de las tarjetas de asistentes.
   * 
   * - 'grid': Muestra las tarjetas en una cuadrícula responsive (1/2/3 columnas según el tamaño de pantalla)
   * - 'list': Muestra las tarjetas en formato horizontal con toda la información en una fila
   * 
   * El renderizado condicional basado en este estado permite mostrar dos layouts completamente diferentes
   * sin duplicar la lógica de datos, solo cambiando la estructura visual.
   */
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const handleDelete = (id: string, name: string) => {
    if (deleteAssistant(id)) {
      // La confirmación ya está manejada en el hook
      console.log(`Asistente "${name}" eliminado`);
    }
  };

  const handleCreate = () => {
    setEditingAssistant(null);
    setIsModalOpen(true);
  };

  const handleEdit = (assistant: Assistant) => {
    setEditingAssistant(assistant);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAssistant(null);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0f1a]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-[#22d3ee]" />
          <p className="text-gray-300">Cargando asistentes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header con título y botón de crear */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/"
              className="text-3xl font-bold text-[#f43f5e] transition-all duration-300 hover:text-[#fb7185] hover:drop-shadow-[0_0_10px_rgba(244,63,94,0.5)]"
            >
              Asistentes de IA
            </Link>
            <p className="mt-2 text-gray-300">
              Gestiona tus asistentes de inteligencia artificial
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* Botones de control de vista */}
            {/* 
              Usamos iconos de Lucide React (LayoutGrid y List) en lugar de texto para:
              1. Mejorar la accesibilidad visual: los iconos son universales y se entienden rápidamente
              2. Ahorrar espacio en la interfaz, especialmente en móviles
              3. Mantener consistencia con el resto de la UI que usa iconos
              4. Los tooltips (title) proporcionan contexto adicional para usuarios que lo necesiten
            */}
            <div className="flex items-center gap-1 rounded-lg border border-[#22d3ee]/20 bg-[#161b2c] p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`rounded-md p-2 transition-all duration-300 ${
                  viewMode === "grid"
                    ? "bg-[#22d3ee]/20 text-[#22d3ee] shadow-[0_0_10px_rgba(34,211,238,0.3)]"
                    : "text-gray-400 hover:text-[#22d3ee] hover:bg-[#22d3ee]/10"
                }`}
                title="Vista de cuadrícula"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`rounded-md p-2 transition-all duration-300 ${
                  viewMode === "list"
                    ? "bg-[#22d3ee]/20 text-[#22d3ee] shadow-[0_0_10px_rgba(34,211,238,0.3)]"
                    : "text-gray-400 hover:text-[#22d3ee] hover:bg-[#22d3ee]/10"
                }`}
                title="Vista de lista"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={handleCreate}
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#f43f5e] to-[#fb7185] px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(244,63,94,0.4)] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#f43f5e] focus:ring-offset-2 focus:ring-offset-[#0a0f1a]"
            >
              <Plus className="h-5 w-5" />
              Crear Asistente
              <Rocket className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Listado de asistentes o estado vacío */}
        {assistants.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#22d3ee]/20 bg-[#161b2c] p-12">
            <MessageSquare className="mb-4 h-12 w-12 text-[#22d3ee]/50" />
            <h3 className="mb-2 text-xl font-semibold text-white">
              No hay asistentes registrados
            </h3>
            <p className="mb-6 text-center text-gray-300">
              Comienza creando tu primer asistente de IA para empezar a trabajar.
            </p>
            <button
              onClick={handleCreate}
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#f43f5e] to-[#fb7185] px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(244,63,94,0.4)] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#f43f5e] focus:ring-offset-2 focus:ring-offset-[#0a0f1a]"
            >
              <Plus className="h-5 w-5" />
              Crear Primer Asistente
              <Rocket className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        ) : (
          <div
            className={`transition-all duration-500 ease-in-out ${
              viewMode === "grid"
                ? "grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col gap-4"
            }`}
          >
            {/* 
              Contenedor principal con renderizado condicional basado en viewMode.
              La transición de 500ms hace que el cambio entre grid y lista sea suave,
              evitando cambios bruscos que puedan desorientar al usuario.
            */}
            {assistants.map((assistant, index) => (
              <div
                key={assistant.id}
                className={`group rounded-lg border border-[#22d3ee]/20 bg-[#161b2c] shadow-sm transition-all duration-500 ease-in-out hover:border-[#22d3ee]/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] ${
                  viewMode === "grid"
                    ? "p-6 hover:scale-105"
                    : "p-4 flex items-center gap-6 hover:scale-[1.02]"
                }`}
                style={{
                  animation: `fadeInUp 0.4s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* 
                  Renderizado condicional basado en viewMode.
                  Muestra dos layouts completamente diferentes:
                  - Grid: Layout vertical tradicional con toda la información apilada
                  - List: Layout horizontal optimizado para ver muchos asistentes rápidamente
                */}
                {viewMode === "grid" ? (
                  <>
                    {/* Vista Grid - Layout vertical */}
                    {/* Nombre del asistente */}
                    <h3 className="mb-4 text-xl font-semibold text-white">
                      {assistant.name}
                    </h3>

                    {/* Badges de Idioma y Tono */}
                    <div className="mb-4 flex flex-wrap gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm ${getLanguageBadgeColor(assistant.language)}`}
                      >
                        <Globe className="h-3 w-3" />
                        {assistant.language}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm ${getToneBadgeColor(assistant.tone)}`}
                      >
                        <MessageSquare className="h-3 w-3" />
                        {assistant.tone}
                      </span>
                    </div>

                    {/* Información adicional */}
                    <div className="mb-4 space-y-3 text-sm text-gray-300">
                      <div className="flex items-center justify-between">
                        <span>Audio:</span>
                        <span className="font-medium text-[#22d3ee]">
                          {assistant.audioEnabled ? "Habilitado" : "Deshabilitado"}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <BarChart className="h-3.5 w-3.5 text-[#22d3ee]" />
                            <span>Distribución de respuestas:</span>
                          </div>
                          <span className="text-xs text-gray-400">
                            {assistant.responseLength.short}% / {assistant.responseLength.medium}% / {assistant.responseLength.long}%
                          </span>
                        </div>
                        {/* 
                          Barra de progreso segmentada que visualiza la distribución de respuestas.
                          
                          Cálculo de anchos dinámicos:
                          - Cada segmento usa style={{ width: 'X%' }} donde X es el porcentaje guardado
                          - Los tres segmentos juntos siempre suman 100% (validado en el modal)
                          - Los colores neón (Cian, Violeta, Rosa) ayudan a distinguir visualmente cada tipo
                          
                          Esta representación visual es más intuitiva que solo mostrar números,
                          permitiendo al usuario entender rápidamente la distribución de probabilidades.
                        */}
                        <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#0a0f1a] border border-[#22d3ee]/20 shadow-sm">
                          <div className="flex h-full">
                            {/* Segmento Cortas - Cian */}
                            <div
                              className="bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] transition-all duration-300"
                              style={{ width: `${assistant.responseLength.short}%` }}
                              title={`Cortas: ${assistant.responseLength.short}%`}
                            />
                            {/* Segmento Medias - Violeta */}
                            <div
                              className="bg-gradient-to-r from-[#a855f7] to-[#8b5cf6] transition-all duration-300"
                              style={{ width: `${assistant.responseLength.medium}%` }}
                              title={`Medias: ${assistant.responseLength.medium}%`}
                            />
                            {/* Segmento Largas - Rosa */}
                            <div
                              className="bg-gradient-to-r from-[#f43f5e] to-[#fb7185] transition-all duration-300"
                              style={{ width: `${assistant.responseLength.long}%` }}
                              title={`Largas: ${assistant.responseLength.long}%`}
                            />
                          </div>
                        </div>
                        {/* Leyenda de colores */}
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                          <div className="flex items-center gap-1">
                            <div className="h-2 w-2 rounded-full bg-[#22d3ee]"></div>
                            <span>Cortas</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="h-2 w-2 rounded-full bg-[#a855f7]"></div>
                            <span>Medias</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="h-2 w-2 rounded-full bg-[#f43f5e]"></div>
                            <span>Largas</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Botones de acción */}
                    <div className="flex flex-wrap gap-2 border-t border-[#22d3ee]/20 pt-4">
                      <button
                        onClick={() => handleEdit(assistant)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-md border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-3 py-2 text-sm font-medium text-[#22d3ee] transition-all duration-300 hover:bg-[#22d3ee]/20 hover:border-[#22d3ee]/50 focus:outline-none focus:ring-2 focus:ring-[#22d3ee] focus:ring-offset-2 focus:ring-offset-[#161b2c]"
                      >
                        <Edit className="h-4 w-4" />
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(assistant.id, assistant.name)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-md border border-[#f43f5e]/30 bg-[#f43f5e]/10 px-3 py-2 text-sm font-medium text-[#f43f5e] transition-all duration-300 hover:bg-[#f43f5e]/20 hover:border-[#f43f5e]/50 focus:outline-none focus:ring-2 focus:ring-[#f43f5e] focus:ring-offset-2 focus:ring-offset-[#161b2c]"
                      >
                        <Trash2 className="h-4 w-4" />
                        Eliminar
                      </button>
                      <Link
                        href={`/${assistant.id}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] px-3 py-2 text-sm font-medium text-white transition-all duration-300 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#22d3ee] focus:ring-offset-2 focus:ring-offset-[#161b2c]"
                      >
                        <GraduationCap className="h-4 w-4" />
                        Entrenar
                      </Link>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Vista Lista - Layout horizontal */}
                    {/* Icono/Imagen a la izquierda */}
                    <div className="flex-shrink-0">
                      <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-[#22d3ee]/30 bg-[#22d3ee]/10">
                        <MessageSquare className="h-8 w-8 text-[#22d3ee]" />
                      </div>
                    </div>

                    {/* Contenido central */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col gap-3">
                        {/* Nombre y badges */}
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-lg font-semibold text-white">
                            {assistant.name}
                          </h3>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium backdrop-blur-sm ${getLanguageBadgeColor(assistant.language)}`}
                          >
                            <Globe className="h-3 w-3" />
                            {assistant.language}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium backdrop-blur-sm ${getToneBadgeColor(assistant.tone)}`}
                          >
                            <MessageSquare className="h-3 w-3" />
                            {assistant.tone}
                          </span>
                        </div>

                        {/* Información en fila */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-400">Audio:</span>
                            <span className="font-medium text-[#22d3ee]">
                              {assistant.audioEnabled ? "Habilitado" : "Deshabilitado"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <BarChart className="h-3.5 w-3.5 text-[#22d3ee]" />
                            <span className="text-xs text-gray-400">
                              {assistant.responseLength.short}% / {assistant.responseLength.medium}% / {assistant.responseLength.long}%
                            </span>
                          </div>
                        </div>

                        {/* Barra de progreso compacta */}
                        <div className="relative h-2 w-full max-w-md overflow-hidden rounded-full bg-[#0a0f1a] border border-[#22d3ee]/20 shadow-sm">
                          <div className="flex h-full">
                            <div
                              className="bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] transition-all duration-300"
                              style={{ width: `${assistant.responseLength.short}%` }}
                            />
                            <div
                              className="bg-gradient-to-r from-[#a855f7] to-[#8b5cf6] transition-all duration-300"
                              style={{ width: `${assistant.responseLength.medium}%` }}
                            />
                            <div
                              className="bg-gradient-to-r from-[#f43f5e] to-[#fb7185] transition-all duration-300"
                              style={{ width: `${assistant.responseLength.long}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Botones de acción a la derecha */}
                    <div className="flex-shrink-0 flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(assistant)}
                        className="rounded-md border border-[#22d3ee]/30 bg-[#22d3ee]/10 p-2 text-[#22d3ee] transition-all duration-300 hover:bg-[#22d3ee]/20 hover:border-[#22d3ee]/50 focus:outline-none focus:ring-2 focus:ring-[#22d3ee] focus:ring-offset-2 focus:ring-offset-[#161b2c]"
                        title="Editar"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(assistant.id, assistant.name)}
                        className="rounded-md border border-[#f43f5e]/30 bg-[#f43f5e]/10 p-2 text-[#f43f5e] transition-all duration-300 hover:bg-[#f43f5e]/20 hover:border-[#f43f5e]/50 focus:outline-none focus:ring-2 focus:ring-[#f43f5e] focus:ring-offset-2 focus:ring-offset-[#161b2c]"
                        title="Eliminar"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <Link
                        href={`/${assistant.id}`}
                        className="rounded-md bg-gradient-to-r from-[#22d3ee] to-[#06b6d4] p-2 text-white transition-all duration-300 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#22d3ee] focus:ring-offset-2 focus:ring-offset-[#161b2c]"
                        title="Entrenar"
                      >
                        <GraduationCap className="h-4 w-4" />
                      </Link>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de creación/edición */}
      <AssistantModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        assistant={editingAssistant}
      />
    </div>
  );
}
