import React, { useState } from "react";
import { View, Image } from "react-native";
import { Layout, Text, Button, Input, Icon } from "@ui-kitten/components";
import { router } from "expo-router";

export default function AuthScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [secureText, setSecureText] = useState(true);

    const onPressLogin = () => {
        router.replace("/chat");
    };

    const toggleSecureEntry = () => setSecureText(!secureText);

    const EyeIcon = (props: any) => (
        <Icon {...props} name={secureText ? "eye-off" : "eye"} />
    );

    return (
        <Layout
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                padding: 24,
                backgroundColor: "#fafafa",
            }}
        >
            <View style={{ alignItems: "center", marginBottom: 32 }}>
                <Image
                    source={{
                        uri: "https://cdn-icons-png.flaticon.com/512/295/295128.png",
                    }}
                    style={{ width: 80, height: 80, marginBottom: 12 }}
                />
                <Text category="h4">Welcome Back</Text>
                <Text appearance="hint">Please sign in to continue</Text>
            </View>

            <Input
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                accessoryLeft={<Icon name="email-outline" />}
                style={{ marginBottom: 16, width: "100%" }}
            />

            <Input
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={secureText}
                accessoryLeft={<Icon name="lock-outline" />}
                accessoryRight={EyeIcon}
                style={{ marginBottom: 24, width: "100%" }}
            />

            <Button style={{ width: "100%", borderRadius: 8 }} onPress={onPressLogin}>
                Sign In
            </Button>

            <View style={{ marginTop: 16 }}>
                <Text appearance="hint" category="c1">
                    Don’t have an account?{" "}
                    <Text
                        status="primary"
                        onPress={() => router.push("/register")}
                        style={{ fontWeight: "bold" }}
                    >
                        Sign up
                    </Text>
                </Text>
            </View>
        </Layout>
    );
}
