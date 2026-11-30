import acedatacloud from "../../acedatacloud.app.mjs";
import { requiredText } from "../../common/utils.mjs";

export default {
  key: "acedatacloud-get-ace-music-task",
  name: "Get ACE Music Task",
  description: "Read the current state and available result of an owned ACE Music task for free. [See the documentation](https://docs.acedata.cloud/en/guides/acemusic/acemusic_tasks)",
  version: "0.0.1",
  type: "action",
  ai: "optimized",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  props: {
    acedatacloud,
    id: {
      type: "string",
      label: "Task ID",
      description: "The original `task_id` returned by an ACE Music submission step. The connected key needs Task API permission.",
    },
  },
  async run({ $ }) {
    const id = requiredText(this.id, "Task ID").trim();
    const task = await this.acedatacloud.request({
      $,
      path: "/acemusic/tasks",
      method: "POST",
      data: {
        action: "retrieve",
        id,
      },
      timeout: 20000,
    });
    const resultId = task?.response?.task_id;
    if (task?.id !== id || (resultId != null && resultId !== id)) {
      throw new Error("ACE Music did not return the requested task. Check the original task ID and connected account.");
    }
    return task;
  },
};
