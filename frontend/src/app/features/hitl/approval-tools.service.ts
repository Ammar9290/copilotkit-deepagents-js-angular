/**
 * HITL Overview — "Register a decision tool", the registration, verbatim.
 * https://docs.copilotkit.ai/angular/deepagents/human-in-the-loop
 *
 * `@Injectable()` with no `providedIn`, as published: the owning component
 * must list it in `providers` and inject it, or the constructor never runs.
 */
import { Injectable } from "@angular/core";
import { registerHumanInTheLoop } from "@copilotkit/angular";
import { z } from "zod";
import { ApprovalCardComponent } from "./approval-card.component";

@Injectable()
export class ApprovalToolsService {
  constructor() {
    registerHumanInTheLoop({
      name: "requestApproval",
      description: "Ask the user before a consequential action",
      parameters: z.object({
        action: z.string(),
        reason: z.string(),
      }),
      component: ApprovalCardComponent,
    });
  }
}
