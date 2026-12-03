import { View, Text, StyleSheet, ScrollView } from "react-native";
import { TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { BarChart, LineChart, PieChart, PopulationPyramid, RadarChart, BubbleChart, CandleStickChart } from "react-native-gifted-charts";
import { Card, PaperProvider } from "react-native-paper";
import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { auth, db } from '../firebase';

//chart 01 
// const savingDate = [
//     { value: 1200, label: 'W1' },
//     { value: 1800, label: 'W2' },
//     { value: 950, label: 'W3' },
//     { value: 2400, label: 'W4' },
//     { value: 1600, label: 'W5' },
//     { value: 2800, label: 'W6' }
// ];
//value: represents the amount saved
//label: represents the x-axis label. 
//Each object(value,label) represents one bar 

//chart 02 
// const discountData = [
//     { value: 8, color: '#164E3D' },
//     { value: 14, color: '#1E6150' },
//     { value: 10, color: '#6D9B83' },
//     { value: 6, color: '#A7C4AE' },
//     { value: 4, color: '#D3E0D3' }
// ];

const discountRanges = [
    { label: '0%', min: 0, max: 0 },
    { label: '1-10%', min: 1, max: 10 },
    { label: '11-20%', min: 11, max: 20 },
    { label: '21-30%', min: 21, max: 30 },
    { label: '31-40%', min: 31, max: 40 },
    { label: '41-50%', min: 41, max: 50 },
    { label: '50%+', min: 51, max: Infinity },
];

//chart03
const scanningData = [
    { value: 5, label: 'Mon' },
    { value: 12, label: 'Tue' },
    { value: 8, label: 'Wed' },
    { value: 15, label: 'Thu' },
    { value: 10, label: 'Fri' },
    { value: 22, label: 'Sat' },
    { value: 14, label: 'Sun' },
];

export default function StatsScreen() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const currentUser = auth.currentUser;
        console.log('Statistics UID:', currentUser?.uid);
        if (!currentUser) {
            setHistory([]);
            setLoading(false);
            return;
        }
        console.log('Statistics collection path:', `users/${currentUser.uid}/history`);

        const historyref = collection(db, 'users', currentUser.uid, 'history');
        // const historyQuery = query(historyref, orderBy('createdAt', 'desc'));
        const historyQuery = query(historyref);
        const unsubscribe = onSnapshot(historyQuery, (snapshot) => {
            const calculations = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            console.log('Statistics records:', snapshot.size);
            setHistory(calculations);
            setLoading(false);
        }, (error) => {
            console.log('Statistics listener error:', error);
            setLoading(false);
        });
        return () => {
            unsubscribe();
        };
    }, []);

    //this function will process the history data and return the weekly total
    const getWeeklySavings = (history) => {
        const today = new Date();

        // Find Monday of the current week
        const currentWeekStart = new Date(today);
        const day = currentWeekStart.getDay();
        const daysFromMonday = (day + 6) % 7;

        currentWeekStart.setDate(currentWeekStart.getDate() - daysFromMonday);
        currentWeekStart.setHours(0, 0, 0, 0);

        // Create six weekly buckets
        const weeks = Array.from({ length: 6 }, (_, index) => {
            const weekStart = new Date(currentWeekStart);
            weekStart.setDate(weekStart.getDate() - (5 - index) * 7);

            return {
                start: weekStart,
                value: 0,
                label: `W${index + 1}`,
            };
        });

        // Add each calculation's savings to its matching week
        history.forEach((item) => {
            console.log('Full calculation record:', item);
            console.log('Savings:', item.savings);
            console.log('Timestamp:', item.timestamp);
            console.log('Timestamp type:', typeof item.timestamp);
            console.log('toDate type:', typeof item.timestamp?.toDate);

            if (!item.timestamp || item.savings == null) {
                // console.log('Record skipped');
                return;
            }

            // const calculationDate = item.createdAt.toDate();
            const calculationDate = item.timestamp.toDate();

            const weekIndex = weeks.findIndex((week) => {
                const nextWeekStart = new Date(week.start);
                nextWeekStart.setDate(nextWeekStart.getDate() + 7);

                return calculationDate >= week.start &&
                    calculationDate < nextWeekStart;
            });

            console.log('Matched week:', weekIndex);

            if (weekIndex !== -1) {
                weeks[weekIndex].value += Number(item.savings);
            }
        });

        return weeks.map(({ value, label }) => ({
            value,
            label,
        }));
    };
    const savingDate = getWeeklySavings(history);
    console.log('Weekly chart data:', JSON.stringify(savingDate, null, 2));

    //chart 02 
    const discountColors = [
        '#164E3D',
        '#1E6150',
        '#6D9B83',
        '#A7C4AE',
        '#D3E0D3',
        '#B8CBBE',
        '#E5ECE5',
    ];

    const getDiscountDistribution = (history) => {
        return discountRanges.map((range, index) => {
            // Count calculations that fall within the current discount range
            const count = history.filter((item) => {
                const discount = Number(item.discountPercentage);

                return discount >= range.min && discount <= range.max;
            }).length;

            return {
                value: count,
                color: discountColors[index],
                label: range.label,
            };
        });
    };

    const discountData = getDiscountDistribution(history);
    console.log('Discount distribution:', discountData);
    const totalDiscountCalculations = discountData.reduce((total, item) => total + item.value, 0);

    //chart 03 
    const getWeeklyActivity = (history) => {
        const today = new Date();

        // Find Monday of the current week
        const weekStart = new Date(today);
        const day = weekStart.getDay();
        const daysFromMonday = (day + 6) % 7;

        weekStart.setDate(weekStart.getDate() - daysFromMonday);
        weekStart.setHours(0, 0, 0, 0);

        // Create seven daily buckets
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

        const activity = days.map((label) => ({
            label,
            value: 0,
        }));

        // Count saved calculations for each day
        history.forEach((item) => {
            if (!item.timestamp) return;

            const calculationDate = item.timestamp.toDate();

            const dayIndex = Math.floor(
                (calculationDate - weekStart) / (1000 * 60 * 60 * 24)
            );

            if (dayIndex >= 0 && dayIndex < 7) {
                activity[dayIndex].value += 1;
            }
        });

        return activity;
    };
    const scanningData = getWeeklyActivity(history);

    return (
        <PaperProvider>
            <ScrollView contentContainerStyle={{ paddingBottom: 100, backgroundColor: '#F8F7F2' }}>
                <View style={styles.container}>
                    <View style={styles.firstsession}>
                        <View style={styles.content}>
                            <Text style={{ fontSize: 16, fontWeight: 'bold', letterSpacing: 1 }}>Saving Insights</Text>
                            <Text style={{ fontSize: 12, color: '#718079', fontWeight: '400' }}>Your shopping performance</Text>
                        </View>
                        <TouchableOpacity style={{ backgroundColor: '#ffffff', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#daded2', height: 50 }}>
                            <MaterialCommunityIcons
                                name="calendar-badge-outline"
                                size={25}
                                color="#164E3D"
                            />
                        </TouchableOpacity>
                    </View>
                    {/* barchart */}
                    <Card style={styles.chartCard}>
                        <Card.Content>
                            <Text style={{ fontWeight: 'bold', fontSize: 16, bottom: 4 }}>
                                Saving Overview
                            </Text>
                            <Text style={{ fontSize: 12, fontWeight: 'semibold', bottom: 5 }}>
                                Your calculated savings over time
                            </Text>
                            <View style={{ top: 8, height: 290 }}>
                                <BarChart
                                    data={savingDate}
                                    barWidth={26}
                                    spacing={18}
                                    // roundedTop
                                    frontColor="#164E3D"
                                    noOfSections={4}
                                    maxValue={3000}
                                    height={240}
                                />
                            </View>
                        </Card.Content>
                    </Card>
                    {/* piechart */}
                    <Card style={{
                        backgroundColor: 'white',
                        top: 45
                    }}>
                        <Card.Content>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={{ fontWeight: 'bold', fontSize: 16, bottom: 4, justifyContent: 'space-between' }}>
                                    Discount Distribution
                                </Text>
                                <Text style={{ marginLeft: 120, fontSize: 16, fontWeight: 'bold' }}>
                                    Total: {totalDiscountCalculations}
                                </Text>
                            </View>
                            <Text style={{ fontSize: 12, fontWeight: 'semibold', bottom: 5 }}>
                                Breakdown of discount calculation
                            </Text>
                            <View style={{ marginTop: 20, height: 195 }}>
                                <PieChart
                                    data={discountData}
                                    donut
                                    radius={95}
                                    innerRadius={60}
                                    innerCircleColor="#ffffff"
                                />
                                {/* {discountData.map((item, index) => (
                                    <View key={index} style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 5, left: 210, bottom: 170 }}>
                                        <View
                                            style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: item.color, marginRight: 8 }}
                                        />
                                        <Text style={{ fontSize: 12, color: '#718079' }}>
                                            {['1-10%', '11-20%', '21-30%', '31-40%', '41-50%'][index]}
                                        </Text>
                                        <Text style={{ marginLeft: 35, fontWeight: 'bold' }}>
                                            {item.value}
                                        </Text>
                                    </View>
                                ))} */}
                                {discountData.map((item, index) => (
                                    <View
                                        key={index}
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            marginVertical: 5,
                                            left: 220,
                                            bottom: 200
                                        }}
                                    >
                                        <View
                                            style={{
                                                width: 12,
                                                height: 12,
                                                borderRadius: 3,
                                                backgroundColor: item.color,
                                                marginRight: 8,
                                            }}
                                        />
                                        <Text style={{ fontSize: 12, color: '#718079' }}>
                                            {item.label}
                                        </Text>
                                        <Text style={{ marginLeft: 20, fontWeight: 'bold' }}>
                                            {item.value}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </Card.Content>
                    </Card>
                    {/* chart 03 */}
                    <Card style={{
                        backgroundColor: 'white',
                        top: 70
                    }}>
                        <Card.Content>
                            <Text style={{ fontWeight: 'bold', fontSize: 16, bottom: 4 }}>
                                Calculated Savings Over Time
                            </Text>
                            <Text style={{ fontSize: 12, fontWeight: 'semibold', bottom: 5 }}>
                                Your calculated savings over the week
                            </Text>
                            <View style={{ top: 8, height: 240, width: 320, bottom: 40 }}>
                                <LineChart
                                    data={scanningData}
                                    // height={180}
                                    thickness={2}
                                    color="#164E3D"
                                    dataPointsColor1="#164E3D"
                                    dataPointsRadius={3}
                                    curved
                                    noOfSections={5}
                                    maxValue={25}
                                    initialSpacing={12}
                                    endSpacing={2}
                                    xAxisLabelTextStyle={{ fontSize: 12 }}
                                />
                            </View>
                        </Card.Content>
                    </Card>
                </View>
            </ScrollView>
        </PaperProvider>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingLeft: 24,
        paddingRight: 24,
        paddingTop: 70,
        paddingBottom: 20,
        flex: 1,
        backgroundColor: '#F8F7F2'
    },
    firstsession: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    chartCard: {
        backgroundColor: 'white',
        top: 24
    }
})

