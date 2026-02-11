export const APIHandle = async (
  route: string,
  method: string,
  body?: string,
  headers?: HeadersInit,
  error?: string,
) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}${route}`, {
      method,
      headers: { "Content-Type": "application/json", ...headers},
      body
    });
    if (!res.ok) {
      throw new Error("Failed to fetch auction product: " + error);
    }

    const { data } = await res.json();
    return data;
  } catch (e) {
    console.error(e, error);
  }
};
