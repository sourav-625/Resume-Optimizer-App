
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },

                setAll(cookiesToSet, headers) {
                    // Update cookies on the incoming request.
                    cookiesToSet.forEach(({ name, value }) => {
                        request.cookies.set(name, value);
                    });

                    // Create a response carrying the updated request.
                    supabaseResponse = NextResponse.next({
                        request,
                    });

                    // Send refreshed cookies to the browser.
                    cookiesToSet.forEach(({ name, value, options }) => {
                        supabaseResponse.cookies.set(name, value, options);
                    });

                    // Apply cache-related headers.
                    Object.entries(headers).forEach(([key, value]) => {
                        supabaseResponse.headers.set(key, value);
                    });
                },
            },
        }
    );

    // Refresh and verify the user's authentication token.
    await supabase.auth.getClaims();

    return supabaseResponse;
}
