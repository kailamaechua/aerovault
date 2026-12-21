
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const respond = (body: object, status = 200) =>
    Response.json(body, { status, headers: corsHeaders });

  let authUserId: string | null = null;

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const authHeader = req.headers.get("Authorization");

    if (!authHeader) {
      return respond({ error: "Unauthorized." }, 401);
    }

    const token = authHeader.replace(/^Bearer\s+/i, "");

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const adminClient = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: authData, error: authError } =
      await userClient.auth.getUser(token);

    if (authError || !authData.user) {
      return respond({ error: "Invalid login session." }, 401);
    }

    const { data: profile, error: profileError } = await userClient
      .from("ems-users")
      .select("is_admin")
      .eq("id", authData.user.id)
      .single();

    if (profileError || !profile?.is_admin) {
      return respond({ error: "Admin access required." }, 403);
    }

    const values = await req.json();

    const f_name = String(values.f_name ?? "").trim();
    const m_name = String(values.m_name ?? "").trim();
    const l_name = String(values.l_name ?? "").trim();
    const ext_name = String(values.ext_name ?? "").trim();
    const email = String(values.email ?? "").trim().toLowerCase();
    const phone = String(values.phone ?? "").trim();
    const password = String(values.password ?? "");
    const is_admin = values.is_admin === true;

    if (!f_name || !l_name || !email || !phone || password.length < 8) {
      return respond({
        error: "Complete all required fields. Password must have at least 8 characters.",
      }, 400);
    }

    const full_name = [f_name, m_name, l_name, ext_name]
      .filter(Boolean)
      .join(" ");

    const { data: created, error: createError } =
      await adminClient.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

    if (createError || !created.user) {
      return respond({
        error: createError?.message ?? "Could not create account.",
      }, 400);
    }

    authUserId = created.user.id;

    const { error: userError } = await adminClient
      .from("ems-users")
      .insert({
        id: authUserId,
        full_name,
        email,
        is_admin,
      });

    if (userError) throw userError;

    const { error: employeeError } = await adminClient
      .from("ems-employees")
      .insert({
        user_id: authUserId,
        f_name,
        m_name,
        l_name,
        ext_name,
        email,
        phone,
      });

    if (employeeError) throw employeeError;

    return respond({
      success: true,
      message: "Account and employee record created successfully.",
      userId: authUserId,
    });

  } catch (error) {
    console.error("Create user error:", error);

    if (authUserId) {
      const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
      const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

      const adminClient = createClient(supabaseUrl, serviceKey);

      await adminClient
        .from("ems-employees")
        .delete()
        .eq("user_id", authUserId);

      await adminClient
        .from("ems-users")
        .delete()
        .eq("id", authUserId);

      await adminClient.auth.admin.deleteUser(authUserId);
    }

    return respond({
      error: error instanceof Error
        ? error.message
        : "Account creation failed.",
    }, 500);
  }
});
