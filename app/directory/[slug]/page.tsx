import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ParcelView } from "@/components/parcel-view";
import { getParcel, parcels } from "@/lib/parcels";

export const instant = false;

export function generateStaticParams() {
  return parcels.map((parcel) => ({ slug: parcel.slug }));
}

export async function generateMetadata(
  props: PageProps<"/directory/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const parcel = getParcel(slug);
  if (!parcel) {
    return { title: "Record not found" };
  }
  return {
    title: parcel.name,
    description: parcel.summary,
  };
}

export default async function ParcelPage(props: PageProps<"/directory/[slug]">) {
  const { slug } = await props.params;
  const parcel = getParcel(slug);
  if (!parcel) notFound();
  return <ParcelView parcel={parcel} />;
}
