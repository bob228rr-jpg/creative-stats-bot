export default function handler(_req, res) {
  res.statusCode = 410;
  res.setHeader("content-type", "text/plain; charset=utf-8");
  res.end("Spreadsheet automation disabled.");
}
