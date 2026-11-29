# Ace Data Cloud

Connect an [Ace Data Cloud application API token](https://platform.acedata.cloud/console/applications) that can access the selected chat models or ACE Music. [Pipedream app registration](https://github.com/PipedreamHQ/pipedream/issues/22155) is pending.

- **List Chat Models** returns chat IDs that appear in both the account model list and the published typed catalog. It does not generate text.
- **Chat With Model** sends a text prompt through the selected model's published Chat Completions, Responses, or Messages endpoint. Check the [model catalog and pricing](https://platform.acedata.cloud/models) before running this action.

ACE Music actions generate a song from a prompt or lyrics, import a reference MP3, cover a track, or blend two tracks. Each action makes one paid submission to the [ACE Music API](https://github.com/AceDataCloud/ACEMusicAPI) and returns its task ID. If a submission times out, check your task history before retrying.

**Get ACE Music Task** takes the original `task_id` from a submission step and returns the current task record. The lookup is free and uses the connected account's Task API permission. Inspect `state` or `status` before using the result under `response`. The same action can read the original task ID returned by Import ACE Music Asset. [ACE Music task guide](https://docs.acedata.cloud/en/guides/acemusic/acemusic_tasks)

Run `npm test` from this directory to exercise the chat and music actions with fixtures.

Import ACE Music Asset supports an enabled MIDI, image or video type. Get ACE Music Asset and List ACE Music Assets use authenticated free reads. Supply the returned asset ID and type when generating a v1.1 song from an idea.
