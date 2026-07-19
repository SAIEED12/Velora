export const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image file provided" });
    }
    
    const formData = new FormData();
    const base64Image = req.file.buffer.toString("base64");
    formData.append("image", base64Image);
    
    const apiKey = process.env.IMGBB_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ message: "IMGBB API Key not configured" });
    }
    
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: "POST",
      body: formData,
    });
    
    const data = await response.json();
    
    if (data.success) {
      res.json({ url: data.data.url });
    } else {
      res.status(500).json({ message: "Image upload failed via ImgBB" });
    }
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ message: "Internal Server Error during upload" });
  }
};
