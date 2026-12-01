import { serverCache } from "@/utils/serverCache";
import { Categories } from "@/api/category";
import { marketplaceService } from "@/api/marketplaceService";

export { default } from "./category";

export async function getServerSideProps(context) {
  try {
    const { params, query, res } = context;
    const { category } = params;
    const forceRefresh = query?.refresh === "1" || query?.nocache === "1";

    // 1. Configurar encabezado de caché HTTP en el navegador (3 horas = 10,800s, revalidación SWR 24h)
    if (res && !forceRefresh) {
      res.setHeader(
        "Cache-Control",
        "public, max-age=10800, stale-while-revalidate=86400"
      );
    } else if (res && forceRefresh) {
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    }

    // 2. Buscar categoría en caché
    const catMetaKey = `cat_meta_${category}`;
    let responseCategory = forceRefresh ? null : serverCache.get(catMetaKey);

    if (!responseCategory) {
      const categoryCtrl = new Categories();
      responseCategory = await categoryCtrl.getBySlug(category);
      if (responseCategory) {
        serverCache.set(catMetaKey, responseCategory);
      }
    }

    if (!responseCategory) {
      responseCategory = {
        id: category,
        name: "Catálogo de Productos",
        filterType: "group",
        slug: category,
      };
    }

    // 3. Buscar productos de la categoría en caché (primer bloque de 30)
    const filterKey = responseCategory.filterType || "group";
    const cacheKey = `cat_prods_${responseCategory.id}_${filterKey}`;
    let responseProduct = forceRefresh ? null : serverCache.get(cacheKey);

    if (!responseProduct) {
      const filters = {};
      if (responseCategory.id && responseCategory.id !== "all") {
        filters[filterKey] = responseCategory.id;
      }
      const data = await marketplaceService.getCatalog(filters, "", 1, null, 30);
      responseProduct = Array.isArray(data) ? data : (data?.results || []);
      if (responseProduct && responseProduct.length > 0) {
        serverCache.set(cacheKey, responseProduct);
      }
    }

    return {
      props: {
        category: responseCategory,
        products: responseProduct || [],
      },
    };
  } catch (error) {
    console.error("Error en getServerSideProps de productos:", error);
    return {
      props: {
        category: { id: "error", name: "Catálogo", filterType: "group" },
        products: [],
      },
    };
  }
}
