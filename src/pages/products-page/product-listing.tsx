import { useEffect, useState } from "react";
import { ApiResponse, ProductGetDto } from "../../constants/types";
import { showNotification } from "@mantine/notifications";
import api from "../../config/axios";
import { PageLayout } from "../../components/ui/page-layout";
import { PageHeader } from "../../components/ui/page-header";
import { AppTable, DataTableCard } from "../../components/ui/data-table";

export const ProductListing = () => {
  const [products, setProducts] = useState<ProductGetDto[]>();

  useEffect(() => {
    async function fetchProducts() {
      const response = await api.get<ApiResponse<ProductGetDto[]>>(
        "/api/products"
      );
      if (response.data.hasErrors) {
        showNotification({ message: "Error fetching products." });
      }

      if (response.data.data) {
        setProducts(response.data.data);
      }
    }

    fetchProducts();
  }, []);

  return (
    <PageLayout>
      <PageHeader
        title="Products"
        subtitle="Browse available products"
      />
      <DataTableCard>
        <AppTable>
          <thead>
            <tr>
              <th>Product name</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
              </tr>
            ))}
          </tbody>
        </AppTable>
      </DataTableCard>
    </PageLayout>
  );
};
