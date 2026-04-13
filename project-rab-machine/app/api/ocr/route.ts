export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File;

  const newForm = new FormData();
  newForm.append("file", file);

  const res = await fetch("https://api.ocr.space/parse/image", {
    method: "POST",
    headers: {
      apikey: process.env.OCR_API_KEY!,
    },
    body: newForm,
  });

  const data = await res.json();
  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" },
  });
}