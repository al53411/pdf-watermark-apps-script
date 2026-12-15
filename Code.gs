function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('PDF Logo Watermark Generator')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// Mengambil daftar file PDF dari Google Drive
function getPdfFilesFromDrive() {
  const files = DriveApp.getFilesByType(MimeType.PDF);
  const result = [];
  let count = 0;
  while (files.hasNext() && count < 50) {
    const f = files.next();
    result.push({
      id: f.getId(),
      name: f.getName(),
      size: f.getSize()
    });
    count++;
  }
  return result;
}

// Mengambil base64 PDF dari Google Drive berdasarkan fileId
function getPdfBase64ById(fileId) {
  const file = DriveApp.getFileById(fileId);
  const bytes = file.getBlob().getBytes();
  return {
    name: file.getName(),
    base64: Utilities.base64Encode(bytes)
  };
}

// Menyimpan hasil PDF ber-watermark kembali ke Google Drive
function saveWatermarkedPdfToDrive(base64Data, fileName, folderId) {
  const cleanName = fileName.replace(/\.pdf$/i, '') + '_watermarked.pdf';
  const decoded = Utilities.base64Decode(base64Data);
  const blob = Utilities.newBlob(decoded, MimeType.PDF, cleanName);

  const file = folderId
    ? DriveApp.getFolderById(folderId).createFile(blob)
    : DriveApp.createFile(blob);

  return {
    id: file.getId(),
    name: file.getName(),
    url: file.getUrl()
  };
}