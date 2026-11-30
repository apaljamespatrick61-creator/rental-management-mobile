import { CommonActions, useNavigation } from "@react-navigation/native";
import { useCallback } from "react";
import { queryClient } from "../../../services/query/query-client";
import { logout as logoutRequest } from "../services/auth-service";
import { useAuthStore } from "../model/auth-store";

export function useLogout() {
  const navigation = useNavigation<any>();

  return useCallback(async () => {
    try {
      await logoutRequest();
    } catch {
      // Local session is cleared even if the server call fails.
    }
    useAuthStore.getState().signOut();
    queryClient.clear();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Auth" }],
      }),
    );
  }, [navigation]);
}
