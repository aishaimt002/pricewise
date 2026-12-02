
import { useState } from 'react';
import { Text, View, StyleSheet, Pressable } from 'react-native';

export default function SwitchableTabs({activeTab, setActiveTab}) {
    // const [activeTab, setActiveTab] = useState('Login');

    return (
        <View style={styles.switchableTab}>
            <Pressable
                style={[
                    styles.tab,
                    activeTab === 'Login' && styles.activeTab
                ]}
                onPress={() => setActiveTab('Login')}
            >
                <Text
                    style={[
                        styles.tabText,
                        activeTab === 'Login' && styles.activeText
                    ]}
                >
                    Log In
                </Text>
            </Pressable>

            <Pressable
                style={[
                    styles.tab,
                    activeTab === 'Create Account' && styles.activeTab
                ]}
                onPress={() => setActiveTab('Create Account')}
            >
                <Text
                    style={[
                        styles.tabText,
                        activeTab === 'Create Account' && styles.activeText
                    ]}
                >
                    Create Account
                </Text>
            </Pressable>

        </View>
    );
}

const styles = StyleSheet.create({
    switchableTab: {
        backgroundColor: '#F0F2EC',
        flexDirection: 'row',
        height: 40,
        marginLeft: 2,
        marginRight: 2,
        padding: 3,
        borderRadius: 8,
        gap: 4,
        marginTop: 20
    },

    tab: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    },

    activeTab: {
        backgroundColor: '#FFFFFF',
    },

    tabText: {
        color: '#718079',
        fontSize: 14,
    },

    activeText: {
        color: '#000000',
        fontWeight: 'bold',
    },
});
