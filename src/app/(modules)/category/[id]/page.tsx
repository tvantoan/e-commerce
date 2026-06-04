"use server";

import { getCategories, getCategoryById } from "@/apis/server/category";
import { Category as CategoryType } from "@/types/category";
import CategoriesDialog from "@/components/shared/purecss/CategoriesDialog";
import Header from "@/components/shared/purecss/Header";
import Description from "@/app/(modules)/category/[id]/_components/Description";
import Forum from "@/app/_components/Forum";
import Comment from "@/components/shared/purecss/Comment";
import Footer from "@/components/shared/purecss/Footer";
import LocationDialog from "@/components/shared/purecss/LocationDialog";
import NotificationDialog from "@/app/_components/NotificationDialog";
import "./category.css";
import ProductSection from "@/app/(modules)/category/[id]/_components/ProductSection";
import BreadCrumb from "@/components/shared/purecss/BreadCrumb";
import Brand from "@/app/(modules)/category/[id]/_components/Brand";
import ImageSlider from "@/app/(modules)/category/[id]/_components/ImageSlider";
import MenuBottomTabs from "@/components/shared/purecss/MenuBottomTabs";

export default async function Category(params: Promise<{ id: string }>) {
  const { id } = await params;
  const categories = await getCategories().catch(() => []);
  const category = (await getCategoryById(Number(id)).catch(
    () => [],
  )) as CategoryType;

  return (
    <>
      <div id="layout-desktop" className="cps-page">
        <Header categories={categories} />
        <div className="cps-container cps-body">
          <div>
            <div className="cps-category">
              <BreadCrumb />
              <ImageSlider />
              <h1>{category?.name}</h1>
              <Brand />
              <ProductSection category={category} />
              {/* <Description /> */}
              <Comment />
            </div>
          </div>
        </div>
        <Footer />
        {/* <MenuBottomTabs/> */}
        <div id="#modal-root">
          <LocationDialog />
        </div>
        <div id="tooltip-root"></div>
      </div>
    </>
  );
}
