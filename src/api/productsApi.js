const baseUrl = import.meta.env.BASE_URL;

function withBaseUrl(path) {
  return `${baseUrl}${String(path).replace(/^\\/+/, '')}`;
}

export async function getProducts() {
  const response = await fetch(withBaseUrl('products.json'));

  if (!response.ok) {
    throw new Error(`Не удалось загрузить каталог (HTTP ${response.status})`);
  }

  const products = await response.json();

  if (!Array.isArray(products)) {
    throw new Error('Неверный формат каталога');
  }

  return products.map((product) => ({
    ...product,
    image: withBaseUrl(product.image),
  }));
}

export async function getProductById(id) {
  const products = await getProducts();
  return products.find((product) => product.id === String(id)) || null;
}
