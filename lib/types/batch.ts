/*
 * node-mirage-api
 *
 * Copyright 2023, Valerian Saliou
 * Author: Valerian Saliou <valerian@valeriansaliou.name>
 */

/**************************************************************************
 * IMPORTS
 ***************************************************************************/

// PROJECT: TYPES
import { AnswerChatRequest, AnswerChatResponse } from "./answer";

/**************************************************************************
 * INTERFACES
 ***************************************************************************/

export type BatchStatus = (
  "queued" | "in_progress" | "cancelling" | "cancelled" | "completed" |
    "expired"
);

export type BatchResultStatus = (
  "succeeded" | "failed" | "cancelled" | "expired"
);

export interface BatchRequestItem<T> {
  custom_id: string;
  data: T;
}

export interface BatchRequest<T> {
  items: BatchRequestItem<T>[];
  expires_in?: number;
  callback_url?: string;
}

export type BatchAnswerChatRequest = BatchRequest<AnswerChatRequest>;

export interface BatchCounts {
  total: number;
  completed: number;
  failed: number;
  cancelled: number;
  expired: number;
  pending: number;
}

export interface BatchUsage {
  input_tokens: number;
  output_tokens: number;
}

export interface BatchEstimate {
  remaining_seconds: number;
}

export interface BatchResponse {
  id: string;
  status: BatchStatus;
  model: string;
  counts: BatchCounts;
  usage: BatchUsage;
  estimate?: BatchEstimate;
  created_at: number;
  started_at?: number;
  finished_at?: number;
  expires_at: number;
}

export interface BatchResultsRequest {
  cursor?: number;
  limit?: number;
}

export interface BatchResultError {
  code: string;
  message: string;
}

export interface BatchResult<T> {
  custom_id: string;
  status: BatchResultStatus;
  data?: T;
  error?: BatchResultError;
}

export interface BatchResultsResponse<T> {
  results: BatchResult<T>[];
  next_cursor?: number;
}

export type BatchAnswerChatResultsResponse = BatchResultsResponse<
  AnswerChatResponse
>;

export interface BatchWebhookPayload {
  event: "batch.finished";

  data: {
    id: string;
    status: BatchStatus;
    counts: BatchCounts;
  };
}
