/*
 * node-mirage-api
 *
 * Copyright 2023, Valerian Saliou
 * Author: Valerian Saliou <valerian@valeriansaliou.name>
 */

/**************************************************************************
 * IMPORTS
 ***************************************************************************/

// PROJECT: MAIN
import { RequestOptionsBase } from "@/mirage";

// PROJECT: RESOURCES
import BaseResource from "@/resources/base-resource";

// PROJECT: TYPES
import {
  BatchAnswerChatRequest,
  BatchAnswerChatResultsResponse,
  BatchResponse,
  BatchResultsRequest
} from "@/types/batch";

/**************************************************************************
 * CLASSES
 ***************************************************************************/

/**
 * Batch
 */
export default class Batch extends BaseResource {
  /**
   * AnswerChat
   */
  public AnswerChat(
    data: BatchAnswerChatRequest, options?: RequestOptionsBase
  ): Promise<BatchResponse> {
    return this.parent.post("/batch/answer/chat", data, options);
  }

  /**
   * Get
   */
  public Get(
    batchID: string, options?: RequestOptionsBase
  ): Promise<BatchResponse> {
    return this.parent.get(
      ("/batch/" + encodeURIComponent(batchID)), {}, options
    );
  }

  /**
   * Results
   */
  public Results(
    batchID: string,
    query?: BatchResultsRequest,
    options?: RequestOptionsBase
  ): Promise<BatchAnswerChatResultsResponse> {
    return this.parent.get(
      ("/batch/" + encodeURIComponent(batchID) + "/results"),

      {
        cursor: query?.cursor,
        limit: query?.limit
      },

      options
    );
  }

  /**
   * Cancel
   */
  public Cancel(
    batchID: string, options?: RequestOptionsBase
  ): Promise<BatchResponse> {
    return this.parent.post(
      ("/batch/" + encodeURIComponent(batchID) + "/cancel"), {}, options
    );
  }
}
