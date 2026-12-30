
const API_BASE = "/api";

export async function adminApi(path, method = "GET", body) {
  try {
    const isFormData = body instanceof FormData;

    const response = await fetch(`${API_BASE}${path}`, {
      method,
      credentials: "include",
      headers: body && !isFormData
        ? { "Content-Type": "application/json" }
        : undefined,
      body: body
        ? isFormData
          ? body
          : JSON.stringify(body)
        : undefined,
    });

    const contentType = response.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      throw new Error(data?.message || "Something went wrong");
    }

    return data;
  } catch (error) {
    throw new Error(error.message || "Could not reach the server");
  }
}

export async function uploadAdminImage(file) {
  const formData = new FormData();
  formData.append("file", file);

  const result = await adminApi("/media/", "POST", formData);
  return result.url;
}
