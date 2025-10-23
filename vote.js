export default async function handler(req, res) {
  if (req.method === "POST") {
    const { voter, candidate } = req.body;

    // For now, we just log the vote.
    console.log(`Vote received from ${voter} → ${candidate}`);

    // Here you could connect to a real database later.
    res.status(200).json({ message: "✅ Vote successfully received!" });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
