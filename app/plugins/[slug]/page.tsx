import { supabase } from "@/lib/supabase";

// SEO dinamico per il plugin specifico
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { slug } = params;

  const { data: plugin } = await supabase
    .from("plugins")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!plugin) {
    return {
      title: "Plugin not found",
      description: "This plugin does not exist."
    };
  }

  return {
    title: `${plugin.name} by ${plugin.developer} | Techno Plugins`,
    description: plugin.description || `Check price and details of ${plugin.name} VST plugin.`
  };
}

export default async function PluginPage({ params }: { params: { slug: string } }) {
  const { slug } = params;

  const { data: plugin } = await supabase
    .from("plugins")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!plugin) return <div>Plugin not found</div>;

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>{plugin.name}</h1>
      <p><strong>Developer:</strong> {plugin.developer}</p>

      <img 
        src={plugin.image_url || "https://via.placeholder.com/400"} 
        alt={plugin.name} 
        style={{ maxWidth: "400px", marginTop: "20px" }} 
      />

      <p style={{ marginTop: "20px" }}>{plugin.description}</p>

      <h3>Pros</h3>
      <p>{plugin.pros}</p>

      <h3>Cons</h3>
      <p>{plugin.cons}</p>

      <a 
        href={plugin.affiliate_url} 
        target="_blank"
        style={{ 
          display: "inline-block",
          marginTop: "20px",
          padding: "10px 20px",
          background: "black",
          color: "white",
          textDecoration: "none"
        }}
      >
        Check Price
      </a>
    </div>
  );
}
