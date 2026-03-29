import { Product, ProductFormValues } from "../types/product";
import { supabase } from "./supabase";

export async function getProducts() {
    const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        throw new Error(error.message);
    }

    return (data ?? []).map((item) => ({
        ...item,
        price: Number(item.price),
    })) as Product[];
}

export async function createProductRecord(formValues: ProductFormValues) {
    const { error } = await supabase.from("products").insert({
        title: formValues.title,
        category: formValues.category,
        price: Number(formValues.price),
        image_url: formValues.image_url,
        description: formValues.description,
    });

    if (error) {
        throw new Error(error.message);
    }
}

export async function updateProductRecord(id: string, formValues: ProductFormValues) {
    const { error } = await supabase
        .from("products")
        .update({
            title: formValues.title,
            category: formValues.category,
            price: Number(formValues.price),
            image_url: formValues.image_url,
            description: formValues.description,
        })
        .eq("id", id);

    if (error) {
        throw new Error(error.message);
    }
}

export async function deleteProductRecord(id: string) {
    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) {
        throw new Error(error.message);
    }
}
