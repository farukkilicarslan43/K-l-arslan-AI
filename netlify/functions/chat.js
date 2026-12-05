
export default async (request) => {
  if (request.method !== "POST") {
    return new Response("Method not allowed", {
      status: 405
    });
  }

  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return Response.json(
        { error: "Mesaj gerekli." },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "API anahtarı henüz eklenmedi." },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          instructions: `Sen KILIÇARSLAN AI'sın.
Profesyonel bir iş ve proje geliştirme asistanısın.
İş fikirleri üret, projeleri planla,
maliyetleri analiz et ve uygulanabilir
çözümler sun. Türkçe, açık ve profesyonel konuş.`,
          input: message
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: "Yapay zekâ bağlantı hatası." },
        { status: response.status }
      );
    }

    return Response.json({
      reply: data.output_text || "Yanıt oluşturulamadı."
    });

  } catch (error) {
    return Response.json(
      { error: "Sunucu hatası." },
      { status: 500 }
    );
  }
};
