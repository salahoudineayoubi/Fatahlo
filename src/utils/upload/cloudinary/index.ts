export async function uploadToCloudinary(file: File): Promise<string> {
  const url = "https://api.cloudinary.com/v1_1/devs3tz3f/upload"
  const formData = new FormData()
  formData.append("file", file)
  formData.append("upload_preset", "unsigned_preset") // ton preset Unsigned

  const res = await fetch(url, {
    method: "POST",
    body: formData,
  })
  const data = await res.json()
  if (!data.secure_url) throw new Error("Upload failed")
  return data.secure_url
}