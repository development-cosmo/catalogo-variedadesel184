/**
 * src/pages/products/[category]/category.js
 * Vista de productos de categoría con soporte para Scroll Automático en lotes de 30
 * y Cascada de Descubrimiento Continuo gobernada por el parámetro del ERP.
 */

import React, { useMemo } from "react";
import { BasicLayout } from "@/layouts";
import {
  Listproducts,
  Footer,
  NotFound,
  FooterApp,
  Redes,
} from "@/components";
import { useContinuousCatalog } from "@/hooks/useCatalog";
import { useCategories } from "@/hooks/useCategories";

export default function CategoryPage(props) {
  const { products: initialProducts, category } = props;
  const categoryTitle = category?.name || "Catálogo de Productos";
  const { discoveryStream } = useCategories();

  const filters = useMemo(() => {
    const f = {};
    if (category?.id) {
      if (category.filterType === "line") f.line = category.id;
      else if (category.filterType === "subgroup") f.subgroup = category.id;
      else f.group = category.id;
    }
    return f;
  }, [category]);

  const {
    categoryProducts,
    recommendedProducts,
    totalCategory,
    isDiscoveryActive,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useContinuousCatalog({
    filters,
    pageSize: 30,
    initialProducts: initialProducts || [],
    enabledDiscovery: Boolean(discoveryStream),
  });

  const displayProducts = categoryProducts.length > 0 ? categoryProducts : (initialProducts || []);
  const hasProducts = displayProducts.length > 0;

  return (
    <div>
      <BasicLayout>
        <Redes />
        {hasProducts ? (
          <Listproducts
            products={displayProducts}
            title={categoryTitle}
            total={totalCategory || displayProducts.length}
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            fetchNextPage={fetchNextPage}
            recommendedProducts={recommendedProducts}
            isDiscoveryActive={isDiscoveryActive}
          />
        ) : (
          <NotFound
            title="No hay productos disponibles en esta categoría en este momento"
          />
        )}
        <FooterApp />
        <Footer />
      </BasicLayout>
    </div>
  );
}
