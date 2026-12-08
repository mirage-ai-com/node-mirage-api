/*
 * node-mirage-api
 *
 * Copyright 2023, Valerian Saliou
 * Author: Valerian Saliou <valerian@valeriansaliou.name>
 */

/**************************************************************************
 * INTERFACES
 ***************************************************************************/

export type CategorizeCategory = "opener" | "question" | "statement";
export type CategorizeConversationCategory = string;

export interface CategorizeConversationRequest {
  locale?: string;
  transcript: CategorizeConversationRequestTranscript[];
}

export interface CategorizeConversationRequestTranscript {
  from: "customer" | "agent";
  text: string;
}

export interface CategorizeQuestionRequest {
  question: string;
}

export interface CategorizeConversationResponse {
  category: CategorizeConversationCategory;
}

export interface CategorizeQuestionResponse {
  category: CategorizeCategory;
  score: number;
  logprob: number;
  scores: Record<CategorizeCategory, number>;
}
