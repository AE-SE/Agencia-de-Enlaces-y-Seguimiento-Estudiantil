"use client";

import { useSyncExternalStore } from "react";

import { hoyEnChile } from "@/app/(portal)/beneficios/beneficios";

const sinSuscripcion = () => () => {};

// La portada, beneficios y FUAS se generan al compilar (estáticas): así no gastan CPU del Worker en cada
// visita (error 1102, ADR 0003). El HTML no trae fecha (null): no se marca ningún plazo como «próximo» o «ya
// pasó» con la fecha de la compilación, que podría estar vieja. Al hidratar, React usa la fecha de hoy en Chile
// (useSyncExternalStore: el servidor da null y el navegador la fecha real, sin desajuste de hidratación).
export function useHoyEnChile(): string | null {
  return useSyncExternalStore(sinSuscripcion, () => hoyEnChile(), () => null);
}
