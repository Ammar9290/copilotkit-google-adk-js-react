"use client";

/**
 * https://docs.copilotkit.ai/google-adk-js/multimodal-attachments
 * The page's snippets, verbatim between #region markers, each in an ADDED
 * wrapper component so a harness tab can mount it.
 */
//#region quick-start (Quick start)
import { CopilotChat } from "@copilotkit/react-core/v2";
//#endregion

// ADDED: wrapper
export function QuickStartChat() {
  return (
    <CopilotChat
      agentId="my_agent" // CHANGED: page has agentId="my-agent"; the Quickstart registers "my_agent"
      attachments={{ enabled: true }} // [!code highlight]
    />
  );
}

// ADDED: wrapper (the Quick start snippet exactly as printed, agent id included)
export function QuickStartVerbatimChat() {
  return (
    //#region quick-start-verbatim
    <CopilotChat
      agentId="my-agent"
      attachments={{ enabled: true }} // [!code highlight]
    />
    //#endregion
  );
}

// ADDED: wrapper
export function ConfigurationChat() {
  return (
    //#region configuration (Configuration)
    <CopilotChat
      attachments={{
        enabled: true,
        // Omit `accept` to allow all file types (default: "*/*").
        // Restrict with a MIME filter if needed:
        accept: "image/*,audio/*,video/*,application/pdf",
        maxSize: 10 * 1024 * 1024,      // 10MB limit (default: 20MB)
      }}
    />
    //#endregion
  );
}

// ADDED: wrapper
export function Base64UploadChat() {
  return (
    //#region base64-upload (Custom upload handler: Base64 (inline))
    <CopilotChat
      attachments={{
        enabled: true,
        onUpload: async (file) => {
          const dataUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(file);
          });
          const base64 = dataUrl.split(",")[1];
          return {
            type: "data",
            value: base64,
            mimeType: file.type,
          };
        },
      }}
    />
    //#endregion
  );
}

// ADDED: `toast` is never defined or imported on the page; stand-in that shows the message on screen
const toast = {
  error: (message: string) => {
    const el = document.createElement("div");
    el.setAttribute("role", "alert");
    el.textContent = `toast.error: ${message}`;
    el.className = "fixed right-4 top-14 z-50 rounded bg-red-600 px-3 py-2 text-sm text-white shadow";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6000);
  },
};

// ADDED: wrapper
export function UploadErrorsChat() {
  return (
    //#region upload-failed (Handling upload errors)
    <CopilotChat
      attachments={{
        enabled: true,
        accept: "image/*",
        maxSize: 5 * 1024 * 1024, // 5MB
        onUploadFailed: (error) => {
          // error.reason: "file-too-large" | "invalid-type" | "upload-failed"
          // error.file: the original File object
          // error.message: human-readable description
          toast.error(error.message);
        },
      }}
    />
    //#endregion
  );
}

// ADDED: wrapper
export function OnErrorChat() {
  return (
    //#region on-error (errors after the message is sent)
    <CopilotChat
      attachments={{ enabled: true }}
      onError={(event) => {
        console.error(`[${event.code}]`, event.error.message);
      }}
    />
    //#endregion
  );
}
