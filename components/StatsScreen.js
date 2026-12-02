import { View, Text, StyleSheet, ScrollView } from "react-native";
import { TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { BarChart, LineChart, PieChart, PopulationPyramid, RadarChart, BubbleChart, CandleStickChart } from "react-native-gifted-charts";
import { Card, PaperProvider } from "react-native-paper";
import React, { useState, useEffect} from 'react';
import {collection, onSnapshot, orderBy, query} from 'firebase/firestore';
import {auth, db} from '../firebase';

//chart 01 
const savingDate = [
    { value: 1200, label: 'W1' },
    { value: 1800, label: 'W2' },
    { value: 950, label: 'W3' },
    { value: 2400, label: 'W4' },
    { value: 1600, label: 'W5' },
    { value: 2800, label: 'W6' }
];
//value: represents the amount saved
//label: represents the x-axis label. 
//Each object(value,label) represents one bar 

//chart 02 
const discountData = [
    { value: 8, color: '#164E3D' },
    { value: 14, color: '#1E6150' },
    { value: 10, color: '#6D9B83' },
    { value: 6, color: '#A7C4AE' },
    { value: 4, color: '#D3E0D3' }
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
                                    Total: 42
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
                                {discountData.map((item, index) => (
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

