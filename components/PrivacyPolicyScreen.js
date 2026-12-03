import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function PrivacyPolicyScreen() {
    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, backgroundColor: '#FFFFFF', padding: 20 }}>

            {/* Header */}
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 40,
                marginBottom: 25,
            }}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons
                        name="arrow-left"
                        size={26}
                        color="#164E3D"
                    />
                </TouchableOpacity>

                <Text style={{
                    fontSize: 20,
                    fontWeight: 'bold',
                    color: '#164E3D',
                    marginLeft: 16,
                }}>
                    Privacy Policy
                </Text>
            </View>

            {/* Policy Content */}
            <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.paragraph}>
                    PriceWise respects your privacy and is committed to
                    protecting your personal information. This policy
                    explains how information is collected and used when
                    you use the application.
                </Text>

                <Text style={styles.paragraph}>
                    PriceWise may store account information, including
                    your name and email address, along with saved
                    product calculations and related barcode details.
                    This information helps provide your account and
                    calculation history.
                </Text>

                <Text style={styles.paragraph}>
                    Your account information and saved calculations are
                    associated with your account. If you have questions
                    about your data or privacy, please contact the
                    PriceWise support team.
                </Text>
            </ScrollView>
        </View>
    );
}

const styles = {
    paragraph: {
        fontSize: 14,
        lineHeight: 23,
        color: '#718079',
        marginBottom: 20,
        textAlign: 'justify',
    },
};
