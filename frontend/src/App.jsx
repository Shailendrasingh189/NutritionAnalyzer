import AppRouter from "./routes/AppRouter";
import { AuthProvider } from "./store/authStore/AuthProvider.jsx";
import { RecipeProvider } from "./store/recipeStore/RecipeProvider.jsx";
import { ToastProvider } from "./store/toastStore/ToastProvider.jsx";

function App() {
  return (
    <>
      <ToastProvider>
        <AuthProvider>
          <RecipeProvider>
            <AppRouter />
          </RecipeProvider>
        </AuthProvider>
      </ToastProvider>
    </>
  );
}

export default App;
