import React, { useState, useEffect } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { View, Text, StyleSheet, Image, TouchableOpacity, Pressable, ScrollView } from 'react-native';
import { BottomNavigation } from 'react-native-paper';
import HistoryScreen from '../components/HistoryScreen';
import StatsScreen from '../components/StatsScreen';
import SettingScreen from './SettingScreen';
import { collection, onSnapshot, orderBy, query, limit } from 'firebase/firestore';
import { auth, db } from '../firebase';

function HomeScreen({ navigation, onViewAll }) {
    const [recentCalculations, setRecentCalculations] = useState([]);
    useEffect(() => {
    const currentUser = auth.currentUser;
       console.log('Dashboard mounted');
    console.log('Authenticated user:', currentUser?.uid);

    if (!currentUser) {
        console.log('No authenticated user found.');
        setRecentCalculations([]);
        return;
    }

    const historyRef = collection(
        db,
        'users',
        currentUser.uid,
        'history'
    );

    // const recentQuery = query(
    //     historyRef,
    //     orderBy('createdAt', 'desc'),
    //     limit(2)
    // );\
    const recentQuery = query(
    historyRef,
    limit(2)
);

    const unsubscribe = onSnapshot(
        recentQuery,
        (snapshot) => {
            console.log('Recent calculation records:', snapshot.size);

            const calculations = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));

            setRecentCalculations(calculations);
        },
        (error) => {
            console.error('Dashboard history listener error:', error);
        }
    );

    return () => unsubscribe();
}, []);

    return (
        <ScrollView
            style={styles.mainContainer}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
        >
            {/* Header */}
            <View style={styles.mainSession}>
                <View style={styles.headerSession}>
                    <Text style={styles.date}>
                        MONDAY, 24 JUNE
                    </Text>

                    <Text style={styles.greeting}>
                        Good morning, Ayesha Imtiaz
                    </Text>

                    <Text style={styles.subtitle}>
                        Ready to shop a little smarter?
                    </Text>
                </View>

                <View style={styles.notification}>
                    <Image
                        source={require('../assets/notification.png')}
                        style={styles.notificationIcon}
                    />
                </View>
            </View>

            {/* Barcode Scanner */}
            <TouchableOpacity
                style={styles.barCode}
                onPress={() => navigation.navigate('BarcodeScanner')}
            >
                <View style={styles.barcodeScanner}>
                    <Image
                        source={require('../assets/barcode.png')}
                        style={styles.barcodeIcon}
                    />
                </View>

                <View style={styles.content}>
                    <Text style={styles.title}>
                        INSTANT PRICE LOOKUP
                    </Text>

                    <Text style={styles.scanTitle}>
                        Scan a barcode
                    </Text>

                    <Text style={styles.scanDescription}>
                        Find product details and calculate your best price.
                    </Text>
                </View>
            </TouchableOpacity>

            {/* Progress Section */}
            <View style={styles.smallStats}>
                <View style={styles.statsContent}>
                    <Text style={styles.sectionLabel}>
                        YOUR PROGRESS
                    </Text>

                    <Text style={styles.sectionTitle}>
                        At a glance
                    </Text>
                </View>

                <View style={styles.month}>
                    <Text style={styles.monthText}>
                        +12% this month
                    </Text>
                </View>
            </View>

            {/* Statistics Cards */}
            <View style={styles.biggerstats}>
                <View style={styles.total}>
                    <View style={styles.verifiedIconContainer}>
                        <Image
                            source={require('../assets/verified.png')}
                            style={styles.verifiedIcon}
                        />
                    </View>

                    <Text style={styles.totalLabel}>
                        Total Savings
                    </Text>

                    <Text style={styles.totalAmount}>
                        $248.60
                    </Text>

                    <Text style={styles.totalDescription}>
                        Across 24 calculations
                    </Text>
                </View>

                <View style={styles.smallerstats}>
                    <View style={styles.originalTotal}>
                        <Text style={styles.cardLabel}>
                            Original total
                        </Text>

                        <Text style={styles.cardAmount}>
                            $1,426
                        </Text>

                        <Text style={styles.cardDescription}>
                            All Time
                        </Text>
                    </View>

                    <View style={styles.originalTotal}>
                        <Text style={styles.cardLabel}>
                            Calculations
                        </Text>

                        <Text style={styles.cardAmount}>
                            24
                        </Text>

                        <Text style={styles.cardDescription}>
                            +3 this week
                        </Text>
                    </View>
                </View>
            </View>

            {/* Recent Calculations Heading */}
            <View style={styles.calculation}>
                <Text style={styles.calculationTitle}>
                    Recent Calculations
                </Text>

                <Pressable onPress={onViewAll}>
                    <Text style={styles.viewAll}>
                        View all
                    </Text>
                </Pressable>
            </View>
    
           {/* Recent Calculations List */}
<View style={{ gap: 12 }}>
    {recentCalculations.length > 0 ? (
        recentCalculations.map((item) => (
            <View key={item.id} style={styles.wallet}>
                <View style={styles.walletIcon}>
                    <Image
                        source={require('../assets/account.png')}
                        style={styles.accountIcon}
                    />
                </View>

                <View style={styles.walletContent}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.walletTitle}>
                            {item.barcode}
                        </Text>

                        <Text style={styles.walletDate}>
                            {item.createdAt?.toDate().toLocaleString('en-PK', {
                                day: 'numeric',
                                month: 'short',
                                hour: 'numeric',
                                minute: '2-digit',
                            })}
                        </Text>
                    </View>

                    <View style={{ alignItems: 'flex-end' }}>
                        <Text style={styles.walletAmount}>
                            Rs. {Number(item.finalPrice).toFixed(2)}
                        </Text>

                        <Text style={styles.walletSavings}>
                            Saved Rs. {Number(item.savings).toFixed(2)}
                        </Text>
                    </View>
                </View>
            </View>
        ))
    ) : (
        <View style={{ paddingVertical: 20, alignItems: 'center' }}>
            <Text style={{ color: '#718079', fontSize: 13 }}>
                No recent calculations yet.
            </Text>
        </View>
    )}
</View>
        </ScrollView>
    );
}

export default function DashboardScreen({ navigation }) {
    const [index, setIndex] = useState(0);

    const [routes] = useState([
        {
            key: 'home',
            title: 'Home',
            focusedIcon: 'home',
            unfocusedIcon: 'home-outline'
        },
        {
            key: 'history',
            title: 'History',
            focusedIcon: 'history',
            unfocusedIcon: 'history'
        },
        {
            key: 'statistics',
            title: 'Statistics',
            focusedIcon: 'chart-box',
            unfocusedIcon: 'chart-box-outline'
        },
        {
            key: 'settings',
            title: 'Settings',
            focusedIcon: 'cog',
            unfocusedIcon: 'cog-outline'
        }
    ]);

    const renderScene = ({ route }) => {
        switch (route.key) {
            case 'home':
                return <HomeScreen navigation={navigation}  onViewAll={() => setIndex(1)}/>;

            case 'history':
                return <HistoryScreen navigate={navigation} />;

            case 'statistics':
                return <StatsScreen navigate={navigation} />;

            case 'settings':
                return <SettingScreen navigate={navigation} />;

            default:
                return null;
        }
    };

    return (
        <View style={styles.appContainer}>
            <BottomNavigation
                navigationState={{ index, routes }}
                onIndexChange={setIndex}
                renderScene={renderScene}
                shifting={false}
                labeled={true}
                activeColor="#164E3D"
                inactiveColor="#718079"
                barStyle={styles.bottomBar}
                activeIndicatorStyle={{
                    backgroundColor: 'transparent',
                }}
                renderIcon={({ route, focused, color }) => (
                    <MaterialCommunityIcons
                        name={focused ? route.focusedIcon : route.unfocusedIcon}
                        size={26}
                        color={color}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({

    // Main Layout
    appContainer: {
        flex: 1,
        backgroundColor: '#F8F7F2'
    },

    mainContainer: {
        flex: 1,
        backgroundColor: '#F8F7F2'
    },

    scrollContent: {
        padding: 20,
        paddingBottom: 30,
    },

    // Header
    mainSession: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    headerSession: {
        flexDirection: 'column',
        gap: 4,
        paddingHorizontal: 12,
        paddingTop: 50,
        paddingBottom: 12,
    },

    date: {
        color: '#164E3D',
        fontWeight: 'bold',
        letterSpacing: 1,
        fontSize: 12,
    },

    greeting: {
        color: '#000000',
        fontSize: 16,
        fontWeight: '600',
    },

    subtitle: {
        color: '#718079',
        fontSize: 12,
        fontWeight: 'bold',
    },

    notification: {
        backgroundColor: 'white',
        width: 55,
        height: 55,
        borderRadius: 30,
        top: 45,
        justifyContent: 'center',
        alignItems: 'center',
    },

    notificationIcon: {
        width: 25,
        height: 25,
        resizeMode: 'contain',
    },

    // Barcode Scanner
    barCode: {
        backgroundColor: '#164E3D',
        padding: 20,
        borderRadius: 20,
        flexDirection: 'row',
        marginTop: 16,
        alignItems: 'center',
    },

    barcodeScanner: {
        backgroundColor: '#1E6150',
        width: 60,
        height: 60,
        borderRadius: 10,
    },

    barcodeIcon: {
        alignSelf: 'center',
        top: 12,
        width: 40,
        height: 40,
        resizeMode: 'contain',
    },

    content: {
        marginLeft: 20,
        marginRight: 12,
        flex: 1,
        gap: 2,
        minWidth: 0,
    },

    title: {
        color: '#ADC3BC',
        fontSize: 11,
        fontWeight: 'bold',
        letterSpacing: 1,
    },

    scanTitle: {
        color: 'white',
        fontSize: 20,
    },

    scanDescription: {
        color: 'white',
        fontWeight: '400',
        fontSize: 12,
    },

    // Progress Section
    smallStats: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 35,
    },

    statsContent: {
        gap: 4,
    },

    sectionLabel: {
        color: '#164E3D',
        fontWeight: '600',
        fontSize: 14,
        letterSpacing: 0.4,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
    },

    month: {
        backgroundColor: '#D0DED5',
        borderRadius: 20,
        marginTop: 8,
        width: 120,
        height: 35,
        justifyContent: 'center',
        alignItems: 'center',
    },

    monthText: {
        fontSize: 12,
    },

    // Statistics Cards
    biggerstats: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 30,
    },

    total: {
        backgroundColor: '#1E6150',
        padding: 20,
        width: '52%',
        borderRadius: 16,
    },

    verifiedIconContainer: {
        backgroundColor: '#2E6F5E',
        width: 50,
        height: 50,
        borderRadius: 6,
    },

    verifiedIcon: {
        alignSelf: 'center',
        top: 12,
        width: 30,
        height: 30,
        resizeMode: 'contain',
    },

    totalLabel: {
        color: '#ADC3BC',
        fontWeight: 'bold',
        marginTop: 12,
    },

    totalAmount: {
        color: 'white',
        fontSize: 24,
        fontWeight: '600',
        marginTop: 6,
    },

    totalDescription: {
        color: '#ADC3BC',
        fontWeight: 'bold',
        marginTop: 8,
        fontSize: 12,
    },

    smallerstats: {
        flex: 1,
        gap: 14,
    },

    originalTotal: {
        backgroundColor: 'white',
        padding: 8,
        borderRadius: 12,
        flex: 1,
        justifyContent: 'center',
    },

    cardLabel: {
        color: 'black',
        fontWeight: '400',
        fontSize: 12,
    },

    cardAmount: {
        color: 'black',
        fontSize: 18,
        fontWeight: '600',
        marginTop: 4,
    },

    cardDescription: {
        color: 'black',
        fontWeight: '500',
        fontSize: 12,
        marginTop: 4,
    },

    calculation: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 35,
        marginBottom: 15,
    },

    calculationTitle: {
        fontSize: 16,
        fontWeight: '600',
    },

    viewAll: {
        color: '#164E3D',
        fontWeight: '500',
        textDecorationLine: 'underline',
    },

    // Calculation Items
    wallet: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 14,
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 12,
    },

    walletIcon: {
        backgroundColor: '#F6E9C5',
        width: 45,
        height: 45,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },

    accountIcon: {
        width: 25,
        height: 25,
        resizeMode: 'contain',
    },

    walletContent: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    walletTitle: {
        fontWeight: '600',
    },

    walletDate: {
        color: '#6D817A',
        fontWeight: '600',
        fontSize: 11,
        marginTop: 4,
    },

    walletAmount: {
        fontWeight: '600',
        textAlign: 'right',
    },

    walletSavings: {
        color: '#164E3D',
        fontWeight: '600',
        fontSize: 11,
        marginTop: 4,
    },

    // Placeholder Screens
    placeholderContainer: {
        flex: 1,
        backgroundColor: '#E2E7E1',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    placeholderTitle: {
        fontSize: 22,
        fontWeight: '600',
        color: '#164E3D',
    },

    placeholderDescription: {
        color: '#718079',
        marginTop: 8,
        textAlign: 'center',
    },
    bottomBar: {
        backgroundColor: '#FFFFFF',
        elevation: 12,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: -3,
        },
        shadowOpacity: 1,
        shadowRadius: 5
    }

});
