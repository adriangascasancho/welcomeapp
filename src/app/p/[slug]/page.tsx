import { createServerSupabaseClient } from "@/lib/supabase-server";
import { notFound } from "next/navigation";
import WelcomeAppView from "./WelcomeAppView";

export default async function PublicWelcomePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createServerSupabaseClient();

  const { data: property } = await supabase
    .from("welcomeapp")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!property) {
    notFound();
  }

  return <WelcomeAppView property={property} />;
}
