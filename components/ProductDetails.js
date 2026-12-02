
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { TextInput, Button, Snackbar, PaperProvider } from 'react-native-paper';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ProductDetails({ route, navigation }) {
    const { codeType, scannedData } = route.params;

    const [originalPrice, setOriginalPrice] = useState('');
    const [discountPercentage, setDiscountPercentage] = useState('');

    const [saving, setSaving] = useState(false);

    // Convert input values into numbers
    const price = Number(originalPrice);
    const discount = Number(discountPercentage);

    // Validate inputs
    const isValid =
        originalPrice.trim() !== '' &&
        discountPercentage.trim() !== '' &&
        Number.isFinite(price) &&
        Number.isFinite(discount) &&
        price > 0 &&
        discount >= 0 &&
        discount <= 100;

    // Calculate final price and savings
    const discountAmount = isValid ? price * (discount / 100) : null;

    const finalPrice = isValid ? price - discountAmount : null;

    const savings = isValid ? discountAmount : null;

    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');

    //save calculation to Firestore 
    const handleSaveCalculation = async () => {
        if (!isValid || saving) { // Prevent saving if inputs are invalid or already saving
            return
        }
        const currentUser = auth.currentUser;
        //currently logged in user 
        if (!currentUser) {
            setSnackbarMessage('Please log in to save your calculation.');
            setSnackbarVisible(true);
            return;
        }
        try {
            setSaving(true);
            await addDoc(collection(db, 'users', currentUser.uid, 'history'), {
                barcode: scannedData,
                codeType: codeType,
                originalPrice: price,
                discountPercentage: discount,
                discountAmount: discountAmount,
                finalPrice: finalPrice,
                savings: savings,
                timestamp: serverTimestamp(),
            });

            setSnackbarMessage('Calculation saved successfully!');
            setSnackbarVisible(true);
        }
        catch (error) {
            console.error('Error saving calculation:', error);
            setSnackbarMessage('Failed to save calculation. Please try again.');
            setSnackbarVisible(true);
        }
        finally {
            setSaving(false);
        }
    };


    return (
        <ScrollView>
            <View style={styles.container}>
                <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialCommunityIcons
                        name="arrow-left"
                        size={24}
                        color="#164E3D"
                    />
                    {/* <Text style={styles.backText}>Back</Text> */}
                    <Text style={styles.heading}>Product Details</Text>
                </Pressable>

                {/* Scanned Product Information */}
                <View style={styles.card}>
                    <View style={styles.row}>
                        <Text style={styles.label}>Scan Type</Text>
                        <Text style={styles.value}>{codeType}</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Scanned Code</Text>
                        <Text style={styles.value}>{scannedData}</Text>
                    </View>
                </View>

                {/* Price Calculation */}
                <Text style={styles.sectionTitle}>Price Calculation</Text>

                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Original Price</Text>

                    <TextInput
                        mode="outlined"
                        placeholder="Enter original price"
                        value={originalPrice}
                        onChangeText={setOriginalPrice}
                        keyboardType="decimal-pad"
                        outlineColor="#daded2"
                        activeOutlineColor="#164E3D"
                        textColor="#000000"
                        left={<TextInput.Affix text="Rs. " />}
                        style={styles.input}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Discount Percentage</Text>

                    <TextInput
                        mode="outlined"
                        placeholder="Enter discount percentage"
                        value={discountPercentage}
                        onChangeText={setDiscountPercentage}
                        keyboardType="decimal-pad"
                        outlineColor="#daded2"
                        activeOutlineColor="#164E3D"
                        textColor="#000000"
                        right={<TextInput.Affix text="%" />}
                        style={styles.input}
                    />
                </View>

                {/* Calculation Summary */}
                {isValid && (
                    <View style={styles.resultCard}>
                        <Text style={styles.resultHeading}>
                            Calculation Summary
                        </Text>

                        <View style={styles.resultRow}>
                            <Text style={styles.resultLabel}>Original Price</Text>
                            <Text style={styles.resultValue}>
                                Rs. {price.toFixed(2)}
                            </Text>
                        </View>

                        <View style={styles.resultRow}>
                            <Text style={styles.resultLabel}>
                                Discount ({discount}%)
                            </Text>
                            <Text style={styles.discountValue}>
                                - Rs. {discountAmount.toFixed(2)}
                            </Text>
                        </View>

                        <View style={styles.divider} />

                        <Text style={styles.finalLabel}>Final Price</Text>

                        <Text style={styles.finalPrice}>
                            Rs. {finalPrice.toFixed(2)}
                        </Text>

                        <Text style={styles.savings}>
                            You save Rs. {savings.toFixed(2)}
                        </Text>
                    </View>
                )}

                {/* Save Calculation Button */}
                <Button
                    onPress={handleSaveCalculation}
                    mode="contained"
                    disabled={!isValid || saving}
                    loading={saving}
                    buttonColor="#164E3D"
                    textColor="#FFFFFF"
                    contentStyle={styles.buttonContent}
                    labelStyle={styles.buttonLabel}
                    style={styles.saveButton}
                >
                    Save Calculation
                </Button>
                <Snackbar
                    visible={snackbarVisible}
                    onDismiss={() => setSnackbarVisible(false)}
                    duration={3000}
                    action={{
                        label: 'Dismiss',
                        onPress: () => setSnackbarVisible(false),
                    }}
                >
                    {snackbarMessage}
                </Snackbar>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 60,
        paddingBottom: 90,
        backgroundColor: '#FFFFFF',
    },
    heading: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#164E3D',
        top: 8, 
        left: 12
    },
    card: {
        padding: 16,
        backgroundColor: '#F3F5F4',
        borderRadius: 10,
        gap: 12,
        marginBottom: 24,
    },
    row: {
        flexDirection: 'row',
        gap: 12,
        flexWrap: 'wrap',
    },
    label: {
        fontSize: 14,
        color: '#718079',
    },
    value: {
        fontSize: 14,
        color: '#164E3D',
        fontWeight: '600',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#164E3D',
        marginBottom: 18,
    },
    inputContainer: {
        gap: 6,
        marginBottom: 16,
    },
    inputLabel: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#333333',
    },
    input: {
        backgroundColor: '#F0F2EC',
        borderRadius: 12,
    },
    resultCard: {
        backgroundColor: '#F0F6F2',
        padding: 18,
        borderRadius: 12,
        marginTop: 8,
    },
    resultHeading: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#718079',
        marginBottom: 16,
    },
    resultRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    resultLabel: {
        fontSize: 14,
        color: '#718079',
    },
    resultValue: {
        fontSize: 14,
        color: '#333333',
        fontWeight: '500',
    },
    discountValue: {
        fontSize: 14,
        color: '#164E3D',
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#D5DDD9',
        marginVertical: 12,
    },
    finalLabel: {
        fontSize: 14,
        color: '#718079',
    },
    finalPrice: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#164E3D',
        marginVertical: 8,
    },
    savings: {
        fontSize: 14,
        fontWeight: '600',
        color: '#164E3D',
    },
    saveButton: {
        borderRadius: 8,
        marginTop: 20,
    },
    buttonContent: {
        height: 48,
        justifyContent: 'center',
    },
    buttonLabel: {
        fontSize: 15,
        fontWeight: '600',
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },

    backText: {
        fontSize: 14,
        color: '#164E3D',
        marginLeft: 8,
        fontWeight: '600',
    }
});
