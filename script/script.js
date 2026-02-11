function doCapture(div) {
  // Get the div content
  const divContent = document.getElementById(div).innerHTML;

  // Create a Blob with the content
  const blob = new Blob([divContent], { type: "text/html" });

  // Create a temporary download link
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "div-content.html";

  // Trigger the download
  document.body.appendChild(link);
  link.click();

  // Clean up
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}
