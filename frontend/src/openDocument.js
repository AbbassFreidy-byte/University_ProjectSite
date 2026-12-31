import { apiFetch } from "./api";

export default async function openDocument(id) {
  const tab = window.open("", "_blank");
  const res = await apiFetch(`/documents/${id}`);
  if (res.ok) tab.location = URL.createObjectURL(await res.blob());
  else tab.close();
}
