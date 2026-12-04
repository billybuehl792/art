import "@fontsource/raleway/300.css";
import "@fontsource/raleway/400.css";
import "@fontsource/raleway/500.css";
import "@fontsource/raleway/600.css";
import "@fontsource/raleway/700.css";
import "@fontsource/raleway/800.css";
import "@fontsource/raleway/900.css";

import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { isAxiosError } from "axios";
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ThemeProvider } from "@mui/material";
import CssBaseline from "@mui/material/CssBaseline";
import { SnackbarProvider } from "notistack";
import { routeTree } from "./routeTree.gen";
import { createAppTheme } from "./config/theme";
import LoadingScreen from "./components/layout/LoadingScreen";
import ErrorScreen from "./components/layout/ErrorScreen";
import NotFoundScreen from "./components/layout/NotFoundScreen";
import ConfirmProvider from "./providers/ConfirmProvider";
import Snackbar from "./components/layout/Snackbar";
import { authQueries } from "./queries/auth";

const handleUnauthorized = (error: unknown) => {
  if (isAxiosError(error) && error.response?.status === 401)
    queryClient.setQueryData(authQueries.me.get().queryKey, {
      authenticated: false,
    });
};

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  queryCache: new QueryCache({ onError: handleUnauthorized }),
  mutationCache: new MutationCache({ onError: handleUnauthorized }),
});

const router = createRouter({
  routeTree,
  context: { queryClient, authenticated: false },
  defaultPendingMs: 0,
  defaultPendingMinMs: 300,
  defaultPendingComponent: LoadingScreen,
  defaultErrorComponent: ErrorScreen,
  defaultNotFoundComponent: NotFoundScreen,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById("root")!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <ThemeProvider theme={createAppTheme()} defaultMode="dark">
        <SnackbarProvider
          maxSnack={3}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          variant="success"
          Components={{
            default: Snackbar,
            error: Snackbar,
            success: Snackbar,
            warning: Snackbar,
            info: Snackbar,
          }}
        >
          <QueryClientProvider client={queryClient}>
            <ConfirmProvider>
              <CssBaseline />
              <RouterProvider router={router} />
            </ConfirmProvider>
          </QueryClientProvider>
        </SnackbarProvider>
      </ThemeProvider>
    </StrictMode>,
  );
}
