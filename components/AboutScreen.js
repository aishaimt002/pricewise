
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function AboutScreen() {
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
                    About PriceWise
                </Text>
            </View>

            {/* About Content */}
            <ScrollView showsVerticalScrollIndicator={false}>

                <Text style={styles.heading}>
                    About PriceWise
                </Text>

                <Text style={styles.paragraph}>
                    PriceWise is a smart shopping companion designed
                    to help users make informed purchasing decisions
                    by understanding product discounts and calculating
                    potential savings. It provides a simple and convenient
                    way to check discounted prices while shopping,
                    helping users stay aware of how much they could
                    save before making a purchase.
                </Text>

                <Text style={styles.heading}>
                    What You Can Do with PriceWise
                </Text>

                <Text style={styles.paragraph}>
                    With PriceWise, users can scan product barcodes
                    to retrieve available product information, enter
                    the original product price and discount percentage,
                    and instantly calculate the final discounted price
                    and estimated savings. Users can also save their
                    calculations, review previous entries in their
                    calculation history, and explore statistics to
                    understand their discount calculations and
                    potential savings over time.
                </Text>

                <Text style={styles.heading}>
                    Our Purpose
                </Text>

                <Text style={styles.paragraph}>
                    Our goal is to make discount calculations easier,
                    faster, and more accessible for everyday shoppers.
                    PriceWise brings product scanning, price calculations,
                    saved history, and useful statistics together in
                    one place. Whether you are comparing discounts
                    or checking an offer while shopping, PriceWise
                    helps you understand the numbers and shop with
                    greater confidence.
                </Text>

                <Text style={styles.footer}>
                    PriceWise — Shop Smart. Save More.
                </Text>

            </ScrollView>
        </View>
    );
}

const styles = {
    heading: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#164E3D',
        marginBottom: 10,
        marginTop: 8,
    },
    paragraph: {
        fontSize: 14,
        lineHeight: 23,
        color: '#718079',
        marginBottom: 20,
        textAlign: 'justify',
    },
    footer: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#164E3D',
        textAlign: 'center',
        marginTop: 15,
        marginBottom: 25,
    },
};
