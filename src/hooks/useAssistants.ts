"use client";

import { useState, useEffect } from "react";
import { Assistant } from "@/types/assistant";

/**
 * Clave utilizada para almacenar los asistentes en LocalStorage.
 * Usamos LocalStorage en lugar de una base de datos porque:
 * - Es una aplicación cliente-side que no requiere servidor
 * - Los datos persisten entre sesiones del navegador
 * - Es suficiente para un MVP/prototipo sin necesidad de backend
 * - Permite que el usuario tenga sus datos localmente sin dependencias externas
 */
const STORAGE_KEY = "assistants";

/**
 * Asistentes iniciales que se cargan automáticamente cuando el LocalStorage está vacío.
 * Estos ejemplos ayudan al usuario a entender cómo funciona la aplicación desde el primer uso.
 */
const initialAssistants: Assistant[] = [
  {
    id: "1",
    name: "Asistente de Ventas",
    language: "Español",
    tone: "Profesional",
    responseLength: {
      short: 30,
      medium: 50,
      long: 20,
    },
    audioEnabled: true,
    rules: "Eres un asistente especializado en ventas...",
  },
  {
    id: "2",
    name: "Soporte Técnico",
    language: "Inglés",
    tone: "Amigable",
    responseLength: {
      short: 20,
      medium: 30,
      long: 50,
    },
    audioEnabled: false,
    rules: "Ayudas a resolver problemas técnicos...",
  },
];

/**
 * Hook personalizado para gestionar los asistentes de IA.
 * 
 * Maneja la persistencia en LocalStorage de forma automática:
 * - Al cargar: busca datos guardados o inicializa con ejemplos
 * - Al modificar: guarda automáticamente cada cambio en LocalStorage
 * 
 * Esto garantiza que los datos persistan entre recargas de página sin necesidad
 * de un backend o base de datos.
 * 
 * @returns {Object} Objeto con los asistentes, estado de carga y funciones CRUD
 */
export function useAssistants() {
  const [assistants, setAssistants] = useState<Assistant[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Carga inicial de datos desde LocalStorage.
   * Si no hay datos guardados, inicializa con los asistentes de ejemplo
   * para que el usuario tenga contenido desde el primer uso.
   */
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setAssistants(parsed);
      } else {
        // Si no hay datos, inicializar con los ejemplos
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialAssistants));
        setAssistants(initialAssistants);
      }
    } catch (error) {
      console.error("Error al cargar asistentes:", error);
      // En caso de error (ej: datos corruptos), inicializar con los ejemplos
      setAssistants(initialAssistants);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Persistencia automática en LocalStorage.
   * Cada vez que cambia el array de asistentes, se guarda automáticamente.
   * El flag isLoading evita guardar durante la carga inicial.
   */
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(assistants));
      } catch (error) {
        console.error("Error al guardar asistentes:", error);
      }
    }
  }, [assistants, isLoading]);

  /**
   * Agrega un nuevo asistente a la lista.
   * Genera un ID único combinando timestamp y string aleatorio para evitar colisiones.
   * 
   * @param {Omit<Assistant, "id">} assistant - Datos del asistente sin ID
   * @returns {Assistant} El asistente creado con su ID generado
   */
  const addAssistant = (assistant: Omit<Assistant, "id">) => {
    const newAssistant: Assistant = {
      ...assistant,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    };
    setAssistants((prev) => [...prev, newAssistant]);
    return newAssistant;
  };

  /**
   * Actualiza un asistente existente por su ID.
   * Usa Partial para permitir actualizaciones parciales (solo algunos campos).
   * 
   * @param {string} id - ID del asistente a actualizar
   * @param {Partial<Assistant>} updates - Campos a actualizar
   */
  const updateAssistant = (id: string, updates: Partial<Assistant>) => {
    setAssistants((prev) =>
      prev.map((assistant) =>
        assistant.id === id ? { ...assistant, ...updates } : assistant
      )
    );
  };

  /**
   * Elimina un asistente con confirmación del usuario.
   * Usa window.confirm para evitar eliminaciones accidentales.
   * 
   * @param {string} id - ID del asistente a eliminar
   * @returns {boolean} true si se eliminó, false si el usuario canceló
   */
  const deleteAssistant = (id: string) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este asistente?")) {
      setAssistants((prev) => prev.filter((assistant) => assistant.id !== id));
      return true;
    }
    return false;
  };

  return {
    assistants,
    isLoading,
    addAssistant,
    updateAssistant,
    deleteAssistant,
  };
}
