const baseUrl = import.meta.env.BASE_URL;

function withBaseUrl(path) {
  const value = String(path);

  // Keep external product-photo URLs unchanged.
  if (
    value.startsWith('https://') ||
    value.startsWith('http://') ||
    value.startsWith('//') ||
    value.startsWith('data:') ||
    value.startsWith('blob:')
  ) {
    return value;
  }

  const normalizedPath = value.startsWith('/') ? value.slice(1) : value;
  return `${baseUrl}${normalizedPath}`;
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
