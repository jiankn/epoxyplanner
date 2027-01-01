export function csvText(rows) {
  const cell = value => {
    let s = String(typeof value === "number" ? Number(value.toPrecision(12)) : value ?? "");
    if (/^\s*[=+\-@]/.test(s) && typeof value !== "number") s = "'" + s;
    return '"' + s.replaceAll('"', '""') + '"';
  };
  return rows.map(row => row.map(cell).join(",")).join("\r\n");
}

export function downloadRows(name, rows) {
  if (!rows) return;
  const url = URL.createObjectURL(new Blob(["\uFEFF", csvText(rows)], {type:"text/csv;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = name + ".csv";
  link.click();
  document.dispatchEvent(new Event("epoxy:csv"));
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
