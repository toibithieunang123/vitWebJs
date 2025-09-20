
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/" | "/api" | "/api/check-server" | "/api/econ" | "/api/econ/market" | "/api/fund" | "/api/wiki" | "/dashboard" | "/dashboard/economy" | "/dashboard/economy/market" | "/wiki" | "/wiki/hello";
		RouteParams(): {
			
		};
		LayoutParams(): {
			"/": Record<string, never>;
			"/api": Record<string, never>;
			"/api/check-server": Record<string, never>;
			"/api/econ": Record<string, never>;
			"/api/econ/market": Record<string, never>;
			"/api/fund": Record<string, never>;
			"/api/wiki": Record<string, never>;
			"/dashboard": Record<string, never>;
			"/dashboard/economy": Record<string, never>;
			"/dashboard/economy/market": Record<string, never>;
			"/wiki": Record<string, never>;
			"/wiki/hello": Record<string, never>
		};
		Pathname(): "/" | "/api" | "/api/" | "/api/check-server" | "/api/check-server/" | "/api/econ" | "/api/econ/" | "/api/econ/market" | "/api/econ/market/" | "/api/fund" | "/api/fund/" | "/api/wiki" | "/api/wiki/" | "/dashboard" | "/dashboard/" | "/dashboard/economy" | "/dashboard/economy/" | "/dashboard/economy/market" | "/dashboard/economy/market/" | "/wiki" | "/wiki/" | "/wiki/hello" | "/wiki/hello/";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/robots.txt" | string & {};
	}
}