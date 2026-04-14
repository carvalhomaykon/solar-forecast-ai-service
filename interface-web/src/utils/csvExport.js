export const jsonToCSV = (data) => {
    if (!data || data.length === 0) return "";

    const headers = Object.keys(data[0]);

    const csv = [
    headers.join(","),
    ...data.map(row =>
        headers.map(field => JSON.stringify(row[field] ?? "")).join(",")
    )
    ].join("\n");

    return csv;
};

export const downloadCSV = (csv, filename = "dados.csv") => {
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};