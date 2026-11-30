"use client";

import { useSyncExternalStore } from "react";

import { hoyEnChile } from "@/app/(portal)/beneficios/beneficios";

const sinSuscripcion = () => () => {};

// La portada, beneficios y FUAS se generan al compilar (estáticas): así no gastan CPU del Worker en cada
// visita (error 1102, ADR 0003). El HTML trae la fecha de la compilación y, al hidratar, React la cambia por
// la de hoy en Chile: useSyncExternalStore usa la del servidor para hidratar sin desajuste y luego la real.
// Sin JavaScript se ve el estado del día del despliegue.
export function useHoyEnChile(fechaDeCompilacion: string): string {
  return useSyncExternalStore(sinSuscripcion, () => hoyEnChile(), () => fechaDeCompilacion);
}
