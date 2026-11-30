# Get ACE Music Task

Read the current state and available results of an existing task with the connected Ace Data Cloud application key. This action performs one free task lookup and requires Task API permission. [ACE Music task guide](https://docs.acedata.cloud/en/guides/acemusic/acemusic_tasks)

1. Add **Get ACE Music Task** to your workflow when the Ace Data Cloud app is available in your workspace.
2. Select the connection that owns the existing task. Map the original submission's `task_id` into **Task ID**, such as `{{steps.submit_music.$return_value.task_id}}` if you named the submission step `submit_music`. You can also paste an existing owned task ID for a standalone lookup.
3. Use the lookup step's `$return_value` for downstream decisions. Check `state` or `status` when present. The API can return an unfinished task with no `response` yet. If it is unfinished, use the same task ID in a later lookup.

The action checks the task ID in the record and in the nested result when present. It returns the accepted record unchanged so the workflow can handle pending, finished, and failed states.
