import type { Task } from "@/types/task";

const getGoogleMapsLink = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.trim())}`;

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export const getTaskClipboardContent = (task: Task, taskNumber?: number) => {
  const rows: Array<{ text: string; html: string }> = [];
  const addRow = (text: string) => rows.push({ text, html: escapeHtml(text) });

  if (taskNumber !== undefined) {
    addRow(`Task ${taskNumber}`);
    addRow("---------");
  }

  addRow(`SCS ID: ${task.scsId}`);
  addRow(`Vendor Call ID: ${task.vendorCallId}`);
  addRow(`Vendor: ${task.vendor}`);
  addRow(`Customer: ${task.customerName}`);
  addRow(`Address: ${task.customerAddress || ""}`);
  if (task.customerAddress?.trim()) {
    const mapUrl = getGoogleMapsLink(task.customerAddress);
    rows.push({ text: `Map: ${mapUrl}`, html: `<a href="${escapeHtml(mapUrl)}">Map</a>` });
  }
  addRow(`Call Description: ${task.callDescription}`);
  addRow(`Call Date: ${new Date(task.callDate).toLocaleDateString()}`);
  addRow(`Status: ${task.status}`);
  addRow(task.assignedTo ? `Assigned To: ${task.assignedTo}` : "Unassigned");
  if (task.remarks) addRow(`Remarks: ${task.remarks}`);
  if (task.scsRemarks) addRow(`SCS Remarks: ${task.scsRemarks}`);
  addRow(`Created: ${new Date(task.createdAt).toLocaleString()}`);
  addRow(`Updated: ${new Date(task.updatedAt).toLocaleString()}`);

  return {
    text: rows.map((row) => row.text).join("\n"),
    html: `<div>${rows.map((row) => row.html).join("<br>")}</div>`,
  };
};

export const writeTaskClipboard = async (content: { text: string; html: string }) => {
  if (typeof ClipboardItem !== "undefined" && navigator.clipboard.write) {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([content.html], { type: "text/html" }),
          "text/plain": new Blob([content.text], { type: "text/plain" }),
        }),
      ]);
      return;
    } catch {
      // Fall back to plain text on browsers or clipboard targets without HTML support.
    }
  }

  await navigator.clipboard.writeText(content.text);
};