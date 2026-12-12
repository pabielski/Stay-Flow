import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAuth } from "../features/auth/hooks/useAuth";

export default function LoginScreen() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const loginMutation = useMutation({ mutationFn: login });

  const handleLogin = () => {
    if (email.trim() === "" || password === "") {
      setValidationError("Podaj e-mail i hasło.");
      return;
    }

    setValidationError(null);
    loginMutation.mutate({ email: email.trim(), password });
  };

  const errorMessage = validationError ?? loginMutation.error?.message ?? null;

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.form}>
        <Text style={styles.title}>StayFlow</Text>
        <Text style={styles.subtitle}>Aplikacja dla personelu</Text>

        <TextInput
          style={styles.input}
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />

        <TextInput
          style={styles.input}
          placeholder="Hasło"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="password"
        />

        {errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

        <Pressable
          style={[
            styles.button,
            loginMutation.isPending && styles.buttonDisabled,
          ]}
          onPress={handleLogin}
          disabled={loginMutation.isPending}
        >
          {loginMutation.isPending ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.buttonText}>Zaloguj</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: "center", backgroundColor: "#f6f7f5" },
  form: { paddingHorizontal: 24, gap: 12 },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#24476b",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#5d6b78",
    textAlign: "center",
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d5dbe0",
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  error: { color: "#a33b3b" },
  button: {
    backgroundColor: "#24476b",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});
