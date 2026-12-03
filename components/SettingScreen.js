import React, { useEffect, useState } from "react"
import { View, Text, StyleSheet, Image, TouchableOpacity, Switch } from "react-native";
import { ToggleButton } from "react-native-paper";
import { Button } from "react-native-paper";
import { signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { PrivacyPolicyScreen} from "../components/PrivacyPolicyScreen";
import { AboutScreen } from "../components/AboutScreen";
import { TermsConditionsScreen } from "./TermsConditionsScreen";
import { useNavigation } from '@react-navigation/native';

export default function SettingScreen() {
    const navigation = useNavigation();
    const [isSwitchOn, setIsSwitchOn] = React.useState(false);
    const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);
    const [userName, setUserName] = useState('');
    const [userEmail, setUserEmail] = useState('');

    useEffect(() => {
        const fetchuserProfile = async () => {
            const currentUser = auth.currentUser;
            if (!currentUser) return;

            try {
                const userRef = doc(db, 'users', currentUser.uid);
                const userSnap = await getDoc(userRef);

                if (userSnap.exists()) {
                    const userData = userSnap.data();
                    setUserName(userData.displayName || currentUser.displayName || '');
                    setUserEmail(userData.email || currentUser.email || '');
                }
                else {
                    setUserName(currentUser.displayName || '');
                    setUserEmail(currentUser.email || '');
                }
            }
            catch (error) {
                console.log('Profile fetch error:', error);
            }
        }
        fetchuserProfile()
    }, [])

    //get the avatars initial 
    const getInitials = (name) => {
        const nameParts = name.trim().split(/\s+/);
        if (nameParts.length === 0 || !nameParts[0]) return '';

        if (nameParts.length === 1) {
            return nameParts[0].charAt(0).toUpperCase();
        }
        return (
            nameParts[0].charAt(0) +
            nameParts[nameParts.length - 1].charAt(0)
        ).toUpperCase();
    }


    const handleSignOut = async () => {
        try {
            await signOut(auth);
            console.log("User signed out successfully");
        }
        catch (error) {
            console.error("Logout error:", error);
        }
    }

    const handleChangePassword = async () => {
        try{
            await signOut(auth);
        }
        catch(error){
            console.log("Logout error:", error);
        }
    }

    return (
        <View style={styles.Container}>
            <View style={styles.firstSession}>
                <Text style={{ fontSize: 16, fontWeight: 'bold', letterSpacing: 1 }}>Settings</Text>
                <Text style={{ fontSize: 12, color: '#718079', fontWeight: '400' }}>Account & Perferences</Text>
            </View>
            {/* <View style={styles.secondSession}>
                <View style={{ flexDirection: 'row', gap: 12 }}>
                    <View style={styles.avatar}>
                        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#7F5600' }}>AM</Text>
                    </View>
                    <View style={styles.content}>
                        <Text style={{ color: '#006E54', fontSize: 14, fontWeight: 'bold', letterSpacing: 1 }}>YOUR PROFILE</Text>
                        <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Alex Morgan</Text>
                        <Text style={{ fontSize: 12, fontWeight: 'semibold', color: '#6D817A' }}>alex@gmail.com</Text>
                    </View>
                </View>
                <View style={{ backgroundColor: '#fffff', justifyContent: 'space-between', left: 80, top: 16, padding: 8, borderRadius: 20, borderWidth: 1, borderColor: '#afafaf', height: 40 }}>
                    <Image source={require('../assets/edit.png')} />
                </View>
            </View> */}
            <View style={styles.secondSession}>
                <View style={{ flexDirection: 'row', gap: 12 }}>
                    <View style={styles.avatar}>
                        <Text style={{
                            fontSize: 18,
                            fontWeight: 'bold',
                            color: '#7F5600'
                        }}>
                            {getInitials(userName)}
                        </Text>
                    </View>

                    <View style={styles.content}>
                        <Text style={{
                            color: '#006E54',
                            fontSize: 14,
                            fontWeight: 'bold',
                            letterSpacing: 1
                        }}>
                            YOUR PROFILE
                        </Text>

                        <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
                            {userName || 'User'}
                        </Text>

                        <Text style={{
                            fontSize: 12,
                            fontWeight: 'semibold',
                            color: '#6D817A'
                        }}>
                            {userEmail}
                        </Text>
                    </View>
                </View>
{/* 
                <View style={{
                    backgroundColor: '#ffffff',
                    justifyContent: 'space-between',
                    left: 80,
                    top: 16,
                    padding: 8,
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: '#afafaf',
                    height: 40
                }}>
                    <Image source={require('../assets/edit.png')} />
                </View> */}
            </View>
            <View style={{ top: 18 }}>
                <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#4c7164', top: 35, letterSpacing: 1 }}>ACCOUNT & SECURITY</Text>
                <TouchableOpacity style={styles.accountsecurity} onPress={handleChangePassword}>
                    <Image source={require('../assets/security.png')} style={{
                        backgroundColor: '#F1F2ED',
                        padding: 20,
                        borderRadius: 8
                    }} />
                    <View style={{ gap: 3 }}>
                        <Text style={{ color: '#000000', fontWeight: '700' }}>Change Password</Text>
                        <Text style={{ fontSize: 12, fontWeight: 'semibold', color: '#6D817A' }}>Updated 3 months ago</Text>
                    </View>
                </TouchableOpacity>
            </View>
            <View style={{ top: 24 }}>
                <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#4c7164', top: 35, letterSpacing: 1.3 }}>PERFERENCES</Text>
                <TouchableOpacity style={styles.accountsecurity}>
                    <Image source={require('../assets/notification.png')} style={{
                        backgroundColor: '#F1F2ED',
                        padding: 20,
                        borderRadius: 8
                    }} />
                    <View style={{ gap: 3 }}>
                        <Text style={{ color: '#000000', fontWeight: '700' }}>Notifications</Text>
                        <Text style={{ fontSize: 12, fontWeight: 'semibold', color: '#6D817A' }}>Saving tips and reminders</Text>
                    </View>
                    <Switch style={{ left: 80 }}
                        value={isSwitchOn} onValueChange={onToggleSwitch} color="#4c7164" uncheckedColor="#A7B0AA"
                    />
                </TouchableOpacity>
            </View>
            <View style={{ top: 30 }}>
                <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#4c7164', top: 35, letterSpacing: 1.3 }}>ABOUT</Text>
                <TouchableOpacity style={{
                    backgroundColor: 'white',
                    padding: 16,
                    top: 20,
                    borderRadius: 12,
                    borderColor: '#dcdcdc',
                    borderWidth: 1,
                    flexDirection: 'row',
                    gap: 12,
                    marginTop: 20
                }} onPress={() => navigation.navigate('PrivacyPolicyScreen')}>
                    <View style={{ gap: 3 }}>
                        <Text style={{ color: '#000000', fontWeight: '500' }}>Privacy Policy</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={{
                    backgroundColor: 'white',
                    padding: 16,
                    top: 20,
                    borderRadius: 12,
                    borderColor: '#dcdcdc',
                    borderWidth: 1,
                    flexDirection: 'row',
                    gap: 12,
                    marginTop: 12
                }} onPress={() => navigation.navigate('TermsConditionsScreen')}>
                    <View style={{ gap: 3 }}>
                        <Text style={{ color: '#000000', fontWeight: '500' }}>Terms & Conditions</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={{
                    backgroundColor: 'white',
                    padding: 16,
                    top: 20,
                    borderRadius: 12,
                    borderColor: '#dcdcdc',
                    borderWidth: 1,
                    flexDirection: 'row',
                    gap: 12,
                    marginTop: 12
                }} onPress={() => navigation.navigate('AboutScreen')}>
                    <View style={{ gap: 3 }}>
                        <Text style={{ color: '#000000', fontWeight: '500' }}>About Price Wise</Text>
                    </View>
                </TouchableOpacity>
            </View>
            <Text style={{ fontSize: 12, color: '#718079', fontWeight: '400', top: 70, alignSelf: 'center' }}>PriceWise version 1.4.0</Text>
            <Button
                onPress={handleSignOut}
                mode="outlined"
                textColor="#ed3801"
                contentStyle={{
                    height: 44,
                    justifyContent: 'center'
                }}
                labelStyle={{
                    fontSize: 16,
                    fontWeight: '600',
                }}
                style={{
                    borderRadius: 8,
                    borderColor: '#dd4804',
                    borderWidth: 1,
                    top: 90,
                    marginBottom: 20,

                }}
            >
                Log Out
            </Button>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        paddingLeft: 30,
        paddingRight: 30,
        paddingTop: 65,
        paddingBottom: 12,
        flex: 1,
        backgroundColor: '#F8F7F2'
    },
    secondSession: {
        backgroundColor: 'white',
        padding: 12,
        top: 20,
        borderRadius: 12,
        borderColor: '#dcdcdc',
        borderWidth: 1,
        flexDirection: 'row',
        gap: 12
    },
    avatar: {
        backgroundColor: '#F6E9C5',
        padding: 20,
        borderRadius: 12
    },
    content: {
        gap: 2
    },
    accountsecurity: {
        backgroundColor: 'white',
        padding: 12,
        top: 20,
        borderRadius: 12,
        borderColor: '#dcdcdc',
        borderWidth: 1,
        flexDirection: 'row',
        gap: 12,
        marginTop: 20
    }
})